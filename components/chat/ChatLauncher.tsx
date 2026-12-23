"use client";

import { MessageCircle } from "lucide-react";
import { useChatContext } from "@/components/chat/ChatProvider";

export function ChatLauncher() {
  const { isOpen, open, launcherRef } = useChatContext();

  if (isOpen) return null;

  return (
    <button
      ref={launcherRef}
      type="button"
      onClick={open}
      aria-label="Ask my AI Assistant"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:bottom-7 sm:right-7"
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      <span className="max-[420px]:hidden">Ask my AI Assistant</span>
    </button>
  );
}
