"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChatContext } from "@/components/chat/ChatProvider";

export function ChatLauncher() {
  const { open, launcherRef } = useChatContext();

  return (
    <Button
      ref={launcherRef}
      type="button"
      aria-label="Ask my AI Assistant"
      onClick={open}
      className="fixed bottom-6 right-6 z-40 gap-2 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 max-[399px]:size-12 max-[399px]:p-0"
    >
      <MessageCircle aria-hidden="true" className="size-5" />
      <span className="max-[399px]:hidden">Ask my AI Assistant</span>
    </Button>
  );
}
