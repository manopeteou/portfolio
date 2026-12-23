"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai/ui";
import { LoaderCircle, SendHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { useChatContext } from "@/components/chat/ChatProvider";

const suggestedQuestions = [
  "What projects has Manassé shipped?",
  "What is his tech stack?",
  "Is he available for remote work?",
  "How was this site built?",
];

function getStatusCode(error: Error | undefined): number | undefined {
  if (!error || !("statusCode" in error)) {
    return undefined;
  }

  return typeof error.statusCode === "number" ? error.statusCode : undefined;
}

export function ChatWindow() {
  const { isOpen, close, inputRef } = useChatContext();
  const [input, setInput] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const messageListRef = useRef<HTMLDivElement | null>(null);
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  );
  const { messages, sendMessage, status, error, regenerate } = useChat({
    transport,
  });
  const isBusy = status === "submitted" || status === "streaming";
  const isUnavailable = getStatusCode(error) === 503;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    inputRef.current?.focus();
  }, [inputRef, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [close, isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const updateIsMobile = () => setIsMobile(mediaQuery.matches);
    updateIsMobile();
    mediaQuery.addEventListener("change", updateIsMobile);

    return () => mediaQuery.removeEventListener("change", updateIsMobile);
  }, []);

  useEffect(() => {
    if (isOpen && messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [isOpen, messages, status]);

  function submitMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || status !== "ready") {
      return;
    }

    setInput("");
    void sendMessage({ text: trimmed });
  }

  if (!isOpen) {
    return null;
  }

  return (
    <section
      role="dialog"
      aria-modal={isMobile || undefined}
      aria-labelledby="chat-title"
      aria-describedby="chat-description"
      className="fixed bottom-24 right-6 z-50 flex h-[70vh] max-h-[42rem] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xl max-sm:inset-0 max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:rounded-none"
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
          className="rounded-md p-2 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      </header>

      <div
        ref={messageListRef}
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
                  disabled={status !== "ready"}
                  onClick={() => submitMessage(question)}
                  className="w-full rounded-xl border border-gold bg-white px-3 py-2 text-left text-sm outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50"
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
              {message.parts.map((part, index) =>
                part.type === "text" ? (
                  <span key={`${message.id}-${index}`}>{part.text}</span>
                ) : null,
              )}
            </div>
          ))
        )}

        {isBusy ? (
          <div
            role="status"
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
            <span>Manassé&apos;s assistant is typing…</span>
          </div>
        ) : null}
      </div>

      {error ? (
        <div role="alert" className="mx-4 mb-3 rounded-lg bg-secondary p-3 text-sm">
          {isUnavailable ? (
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
          <button
            type="button"
            onClick={() => void regenerate()}
            className="mt-2 font-medium underline outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            Retry
          </button>
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitMessage(input);
        }}
        className="flex items-end gap-2 border-t border-border p-3"
      >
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
          disabled={status !== "ready"}
          maxLength={1000}
          rows={2}
          aria-label="Your message"
          placeholder="Ask a question…"
          className="min-h-11 flex-1 resize-none rounded-lg border border-border bg-white px-3 py-2 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-60"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={status !== "ready" || !input.trim()}
          className="rounded-lg bg-primary p-3 text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50"
        >
          <SendHorizontal aria-hidden="true" className="size-4" />
        </button>
      </form>
    </section>
  );
}
