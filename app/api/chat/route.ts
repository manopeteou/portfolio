import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import {
  APICallError,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from "ai";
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

type PrimedStream<T> = {
  reader: ReadableStreamDefaultReader<T>;
  parts: T[];
};

type ParseMessagesResult =
  | { ok: true; messages: ChatMessage[] }
  | { ok: false; rule: ValidationRule };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function visibleTextLength(message: unknown): number {
  if (!isRecord(message) || !Array.isArray(message.parts)) {
    return 0;
  }

  return message.parts.reduce((length, part) => {
    if (isRecord(part) && part.type === "text" && typeof part.text === "string") {
      return length + part.text.length;
    }

    return length;
  }, 0);
}

function logValidationFailure(rule: ValidationRule, payload?: unknown): void {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  const rawMessages =
    isRecord(payload) && Array.isArray(payload.messages)
      ? payload.messages
      : null;
  const messages = (rawMessages ?? []).map((message) => {
    const role =
      isRecord(message) &&
      (message.role === "user" ||
        message.role === "assistant" ||
        message.role === "system")
        ? message.role
        : "invalid";

    return {
      role,
      characterLength: visibleTextLength(message),
    };
  });

  console.warn(
    `Chat request validation failed: ${JSON.stringify({
      rule,
      messageCount: rawMessages?.length ?? null,
      messages,
    })}`,
  );
}

function parseMessages(payload: unknown): ParseMessagesResult {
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
        part.type === "text" &&
        typeof part.text !== "string"
      ) {
        return { ok: false, rule: "wrong message shape/role" };
      }

      if (part.type === "reasoning" && typeof part.text !== "string") {
        return { ok: false, rule: "wrong message shape/role" };
      }

      if (part.type === "text") {
        content += part.text;
      }
    }

    messages.push({ role: message.role, content });
    if (message.role === "user") {
      latestUserText = content;
    }
  }

  if (latestUserText.length > 1000) {
    return { ok: false, rule: "message too long" };
  }

  return { ok: true, messages: messages.slice(-10) };
}

async function primeStream<T extends { type: string }>(
  stream: ReadableStream<T>,
): Promise<PrimedStream<T>> {
  const reader = stream.getReader();
  const parts: T[] = [];

  // Hold the response open until provider errors can still become HTTP errors.
  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      return { reader, parts };
    }

    parts.push(value);
    if (value.type === "error" && "error" in value) {
      throw value.error;
    }
    if (value.type === "text-delta") {
      return { reader, parts };
    }
  }
}

function replayStream<T extends { type: string }>(
  reader: ReadableStreamDefaultReader<T>,
  parts: T[],
  onPart: (part: T) => void,
  onDone: () => void,
): ReadableStream<T> {
  let index = 0;

  return new ReadableStream<T>({
    async pull(controller) {
      if (index < parts.length) {
        onPart(parts[index]);
        controller.enqueue(parts[index]);
        index += 1;
        return;
      }

      const { done, value } = await reader.read();
      if (done) {
        onDone();
        reader.releaseLock();
        controller.close();
        return;
      }

      onPart(value);
      controller.enqueue(value);
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

function getErrorStatusCode(error: unknown): number | null {
  if (APICallError.isInstance(error)) {
    return error.statusCode ?? null;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    typeof error.statusCode === "number"
  ) {
    return error.statusCode;
  }

  return null;
}

function logProviderError(
  error: unknown,
  modelId: string,
  messages: ChatMessage[],
  apiKey: string,
): void {
  if (process.env.NODE_ENV !== "production") {
    const rawMessage =
      error instanceof Error ? error.message : "Unknown provider error";
    const includesUserMessage = messages.some(
      (message) =>
        message.role === "user" &&
        message.content.length > 0 &&
        rawMessage.includes(message.content),
    );
    const message =
      includesUserMessage || rawMessage.includes(apiKey)
        ? "Provider error message redacted."
        : rawMessage;

    console.error("Chat provider error", {
      modelId,
      statusCode: getErrorStatusCode(error),
      message,
    });
  }
}

function isUnavailableError(error: unknown): boolean {
  if (APICallError.isInstance(error)) {
    return (
      error.statusCode === 408 ||
      error.statusCode === 429 ||
      (error.statusCode !== undefined && error.statusCode >= 500) ||
      (error.statusCode === undefined && error.isRetryable)
    );
  }

  if (typeof error !== "object" || error === null) {
    return false;
  }

  const statusCode = "statusCode" in error ? error.statusCode : undefined;
  const isRetryable = "isRetryable" in error && error.isRetryable === true;
  return (
    statusCode === 408 ||
    statusCode === 429 ||
    (typeof statusCode === "number" && statusCode >= 500) ||
    (statusCode === undefined && isRetryable)
  );
}

function errorResponse(error: unknown): Response {
  if (isUnavailableError(error)) {
    return Response.json(
      { error: "The assistant is unavailable right now." },
      { status: 503 },
    );
  }

  return Response.json(
    { error: "The assistant could not complete your request." },
    { status: 500 },
  );
}

// Per-visitor rate limiting will be added in phase 4.
export async function POST(request: Request): Promise<Response> {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    logValidationFailure("invalid JSON");
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseMessages(payload);
  if (!parsed.ok) {
    logValidationFailure(parsed.rule, payload);
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const messages = parsed.messages;

  const apiKey = process.env.OPENROUTER_API_KEY;
  const modelId = process.env.CHAT_MODEL;
  if (!apiKey || !modelId?.trim()) {
    console.error("missing configuration");
    return Response.json(
      { error: "The assistant could not complete your request." },
      { status: 500 },
    );
  }

  try {
    const openrouter = createOpenRouter({ apiKey });
    const result = streamText({
      model: openrouter(modelId),
      instructions: buildSystemPrompt(),
      messages,
      maxRetries: 0,
    });
    const primed = await primeStream(result.stream);

    let modelIdLogged = false;
    const logModelId = (usedModelId: string) => {
      if (modelIdLogged) {
        return;
      }

      modelIdLogged = true;
      if (process.env.NODE_ENV !== "production") {
        console.info("Chat model used:", usedModelId);
      }
    };
    const reportModelPart = (part: { type: string }) => {
      if (part.type !== "finish-step" || !("response" in part) || !isRecord(part.response)) {
        return;
      }

      const usedModelId = part.response.modelId;
      if (typeof usedModelId === "string") {
        logModelId(usedModelId);
      }
    };

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({
        stream: replayStream(
          primed.reader,
          primed.parts,
          reportModelPart,
          () => logModelId(modelId),
        ),
        onError: (error) => {
          logProviderError(error, modelId, messages, apiKey);
          return "The response could not be completed. Please retry.";
        },
      }),
    });
  } catch (error) {
    logProviderError(error, modelId, messages, apiKey);
    return errorResponse(error);
  }
}
