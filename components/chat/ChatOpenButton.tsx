"use client";

import { MessageCircle } from "lucide-react";
import { useChatContext } from "@/components/chat/ChatProvider";

export function ChatOpenButton({
  compact = false,
  label = "Ask AI ✨",
}: {
  compact?: boolean;
  label?: string;
}) {
  const { open } = useChatContext();

  return (
    <button
      type="button"
      onClick={open}
      className={`chat-shimmer relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-primary font-medium text-primary-foreground outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        compact ? "size-10 px-2 sm:h-10 sm:w-auto sm:px-4" : "px-5 py-3"
      }`}
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      <span className={`relative z-10 ${compact ? "hidden sm:inline" : ""}`}>{label}</span>
      {compact ? <span className="sr-only">Ask my AI assistant</span> : null}
    </button>
  );
}
