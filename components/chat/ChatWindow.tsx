"use client";

import { LoaderCircle, SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { useChatContext } from "@/components/chat/ChatProvider";

type Message = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

type ChatError = "generic" | "unavailable" | "daily-cap";

function errorCode(payload: unknown): string | null {
  if (typeof payload !== "object" || payload === null || !("error" in payload)) {
    return null;
  }
  return typeof payload.error === "string" ? payload.error : null;
}

function retrySeconds(payload: unknown, header: string | null): number {
  const headerSeconds = Number(header);
  if (Number.isSafeInteger(headerSeconds) && headerSeconds > 0) {
    return headerSeconds;
  }
  if (
    typeof payload === "object" &&
    payload !== null &&
    "retryAfterSeconds" in payload &&
    typeof payload.retryAfterSeconds === "number" &&
    Number.isSafeInteger(payload.retryAfterSeconds) &&
    payload.retryAfterSeconds > 0
  ) {
    return payload.retryAfterSeconds;
  }
  return 1;
}

const suggestedQuestions = [
  "What projects has Manassé shipped?",
  "What is his tech stack?",
  "Is he available for remote work?",
  "How was this site built?",
];

function messageText(message: Message): string {
  return message.parts.map((part) => part.text).join("");
}

export function ChatWindow() {
  const { isOpen, close, inputRef } = useChatContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<ChatError | null>(null);
  const [rateLimitSeconds, setRateLimitSeconds] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, isOpen]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [isOpen, messages, isStreaming]);

  useEffect(() => {
    if (rateLimitSeconds === null) return;
    const timer = window.setTimeout(
      () =>
        setRateLimitSeconds((seconds) =>
          seconds === null || seconds <= 1 ? null : seconds - 1,
        ),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [rateLimitSeconds]);

  useEffect(() => () => requestRef.current?.abort(), []);

  async function requestReply(history: Message[]) {
    const assistantId = crypto.randomUUID();
    const assistantMessage: Message = {
      id: assistantId,
      role: "assistant",
      parts: [{ type: "text", text: "" }],
    };

    setMessages([...history, assistantMessage]);
    setError(null);
    setRateLimitSeconds(null);
    setIsStreaming(true);

    const controller = new AbortController();
    requestRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let payload: unknown = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (response.status === 429) {
          setError(null);
          setRateLimitSeconds(
            retrySeconds(payload, response.headers.get("Retry-After")),
          );
        } else if (response.status === 503 && errorCode(payload) === "daily_cap") {
          setError("daily-cap");
        } else {
          setError(response.status === 503 ? "unavailable" : "generic");
        }
        return;
      }

      if (!response.body) {
        throw new Error("The assistant response stream was empty.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const text = decoder.decode(value, { stream: true });
        if (text) {
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantId
                ? {
                    ...message,
                    parts: [{ type: "text", text: messageText(message) + text }],
                  }
                : message,
            ),
          );
        }
      }
      const finalText = decoder.decode();
      if (finalText) {
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId
              ? {
                  ...message,
                  parts: [{ type: "text", text: messageText(message) + finalText }],
                }
              : message,
          ),
        );
      }
    } catch {
      if (!controller.signal.aborted) setError("generic");
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
      setIsStreaming(false);
    }
  }

  function submitMessage(text: string) {
    const trimmed = text.trim();
    if (
      !trimmed ||
      isStreaming ||
      rateLimitSeconds !== null
    ) {
      return;
    }
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text: trimmed }],
    };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    void requestReply(history);
  }

  function retry() {
    const history =
      messages.at(-1)?.role === "assistant" ? messages.slice(0, -1) : messages;
    void requestReply(history);
  }

  if (!isOpen) return null;

  return (
    <section
      role="dialog"
      aria-modal={isMobile || undefined}
      aria-labelledby="chat-title"
      aria-describedby="chat-description"
      className="fixed bottom-24 right-5 z-50 flex h-[min(70vh,42rem)] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl max-sm:inset-0 max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none"
    >
      <header className="flex items-start justify-between gap-4 border-b border-border p-4">
        <div>
          <h2 id="chat-title" className="font-semibold">
            Manassé&apos;s AI assistant
          </h2>
          <p id="chat-description" className="mt-1 text-xs text-muted-foreground">
            AI-generated answers, may contain errors
          </p>
        </div>
        <button
          type="button"
          aria-label="Close chat"
          onClick={close}
          className="rounded-md p-2 outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <div
        ref={listRef}
        role="log"
        aria-label="Conversation"
        aria-live="polite"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
      >
        {messages.length === 0 ? (
          <ul className="space-y-2">
            {suggestedQuestions.map((question) => (
              <li key={question}>
                <button
                  type="button"
                  disabled={isStreaming || rateLimitSeconds !== null}
                  onClick={() => submitMessage(question)}
                  className="w-full rounded-xl border border-gold px-3 py-2 text-left text-sm outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-50"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm ${
                message.role === "user"
                  ? "ml-auto bg-primary text-primary-foreground"
                  : "mr-auto bg-secondary text-foreground"
              }`}
            >
              {messageText(message)}
            </div>
          ))
        )}

        {isStreaming ? (
          <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            <span>Manassé&apos;s assistant is typing…</span>
          </div>
        ) : null}
      </div>

      {error || rateLimitSeconds !== null ? (
        <div role="alert" className="mx-4 mb-3 rounded-lg bg-secondary p-3 text-sm">
          {rateLimitSeconds !== null ? (
            <p>
              You&apos;re sending messages too fast. Try again in{" "}
              {rateLimitSeconds} seconds.
            </p>
          ) : error === "daily-cap" ? (
            <p>
              The assistant has reached its daily limit. You can reach Manassé by{" "}
              <a className="font-medium underline" href={profile.links.email}>
                email
              </a>
              .
            </p>
          ) : error === "unavailable" ? (
            <p>
              The assistant is unavailable right now. You can reach Manassé by{" "}
              <a className="font-medium underline" href={profile.links.email}>
                email
              </a>
              .
            </p>
          ) : (
            <p>Something went wrong. Please try again.</p>
          )}
          {error === "generic" || error === "unavailable" ? (
            <button
              type="button"
              onClick={retry}
              className="mt-2 font-medium underline outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Retry
            </button>
          ) : null}
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitMessage(input);
        }}
        className="flex items-end gap-2 border-t border-border p-3"
      >
        <div className="min-w-0 flex-1">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.nativeEvent.isComposing
              ) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            disabled={
              isStreaming ||
              rateLimitSeconds !== null
            }
            maxLength={500}
            rows={2}
            aria-label="Your message"
            placeholder="Ask a question…"
            className="min-h-11 w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-60"
          />
          {input.length > 400 ? (
            <p className="mt-1 text-right text-xs text-muted-foreground">
              {input.length}/500
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          aria-label="Send message"
          disabled={
            isStreaming ||
            !input.trim() ||
            rateLimitSeconds !== null
          }
          className="rounded-lg bg-primary p-3 text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-50"
        >
          <SendHorizontal aria-hidden="true" className="size-4" />
        </button>
      </form>
    </section>
  );
}
