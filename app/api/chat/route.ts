import { buildSystemPrompt } from "@/lib/prompt";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ValidationRule =
  | "invalid JSON"
  | "too many messages"
  | "message too long"
  | "wrong message shape/role";

type ParseResult =
  | { ok: true; messages: ChatMessage[] }
  | { ok: false; rule: ValidationRule };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function visibleText(message: unknown): string {
  if (!isRecord(message) || !Array.isArray(message.parts)) return "";

  return message.parts.reduce((text, part) => {
    if (isRecord(part) && part.type === "text" && typeof part.text === "string") {
      return text + part.text;
    }
    return text;
  }, "");
}

function logValidationFailure(rule: ValidationRule, payload?: unknown): void {
  if (process.env.NODE_ENV === "production") return;

  const rawMessages =
    isRecord(payload) && Array.isArray(payload.messages)
      ? payload.messages
      : null;
  const summary = (rawMessages ?? []).map((message) => ({
    role:
      isRecord(message) &&
      (message.role === "user" ||
        message.role === "assistant" ||
        message.role === "system")
        ? message.role
        : "invalid",
    characterLength: visibleText(message).length,
  }));
  console.warn(
    `Chat request validation failed: ${JSON.stringify({
      rule,
      messageCount: rawMessages?.length ?? null,
      messages: summary,
    })}`,
  );
}

function parseMessages(payload: unknown): ParseResult {
  if (!isRecord(payload) || !Array.isArray(payload.messages)) {
    return { ok: false, rule: "wrong message shape/role" };
  }
  if (payload.messages.length > 20) {
    return { ok: false, rule: "too many messages" };
  }
  if (payload.messages.length === 0) {
    return { ok: false, rule: "wrong message shape/role" };
  }

  const messages: ChatMessage[] = [];
  let latestUserText = "";

  for (const message of payload.messages) {
    if (
      !isRecord(message) ||
      typeof message.id !== "string" ||
      (message.role !== "user" && message.role !== "assistant") ||
      !Array.isArray(message.parts) ||
      message.parts.length === 0
    ) {
      return { ok: false, rule: "wrong message shape/role" };
    }

    let content = "";
    for (const part of message.parts) {
      if (!isRecord(part) || typeof part.type !== "string") {
        return { ok: false, rule: "wrong message shape/role" };
      }
      if (
        (part.type === "text" || part.type === "reasoning") &&
        typeof part.text !== "string"
      ) {
        return { ok: false, rule: "wrong message shape/role" };
      }
      if (part.type === "text") content += part.text;
    }

    messages.push({ role: message.role, content });
    if (message.role === "user") latestUserText = content;
  }

  if (latestUserText.length > 1000) {
    return { ok: false, rule: "message too long" };
  }

  return { ok: true, messages: messages.slice(-10) };
}

function jsonError(message: string, status: number): Response {
  return Response.json({ error: message }, { status });
}

function messageText(value: unknown): string {
  if (!isRecord(value) || !Array.isArray(value.choices)) return "";
  const choice = value.choices[0];
  if (!isRecord(choice) || !isRecord(choice.delta)) return "";
  const content = choice.delta.content;
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content.reduce((text, item) => {
    if (isRecord(item) && typeof item.text === "string") return text + item.text;
    return text;
  }, "");
}

function openRouterTextStream(body: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      while (true) {
        const lineBreak = buffer.indexOf("\n");
        if (lineBreak !== -1) {
          const line = buffer.slice(0, lineBreak).replace(/\r$/, "");
          buffer = buffer.slice(lineBreak + 1);
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") {
            controller.close();
            reader.releaseLock();
            return;
          }
          try {
            const text = messageText(JSON.parse(data) as unknown);
            if (text) {
              controller.enqueue(encoder.encode(text));
              return;
            }
          } catch {
            continue;
          }
          continue;
        }

        const { done, value } = await reader.read();
        if (done) {
          buffer += decoder.decode();
          if (buffer.trim()) {
            const finalLine = buffer.replace(/\r$/, "");
            if (finalLine.startsWith("data:")) {
              const data = finalLine.slice(5).trim();
              if (data !== "[DONE]") {
                try {
                  const text = messageText(JSON.parse(data) as unknown);
                  if (text) controller.enqueue(encoder.encode(text));
                } catch {
                  // Ignore an incomplete final provider event.
                }
              }
            }
          }
          controller.close();
          reader.releaseLock();
          return;
        }

        buffer += decoder.decode(value, { stream: true });
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    logValidationFailure("invalid JSON");
    return jsonError("Invalid request.", 400);
  }

  const parsed = parseMessages(payload);
  if (!parsed.ok) {
    logValidationFailure(parsed.rule, payload);
    return jsonError("Invalid request.", 400);
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.CHAT_MODEL;
  if (!apiKey || !model?.trim()) {
    console.error("missing configuration");
    return jsonError("The assistant could not complete your request.", 500);
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        stream: true,
        messages: [
          { role: "system", content: buildSystemPrompt() },
          ...parsed.messages,
        ],
      }),
      cache: "no-store",
    });

    if (!response.ok || !response.body) {
      if (response.status === 429 || response.status >= 500) {
        return jsonError("The assistant is unavailable right now.", 503);
      }
      return jsonError("The assistant could not complete your request.", 500);
    }

    return new Response(openRouterTextStream(response.body), {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return jsonError("The assistant is unavailable right now.", 503);
  }
}
