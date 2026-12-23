"use client";

import { Button } from "@/components/ui/button";
import { useChatContext } from "@/components/chat/ChatProvider";

export function ChatOpenButton() {
  const { open } = useChatContext();

  return (
    <Button
      type="button"
      className="rounded-full"
      onClick={open}
    >
      Chat with my AI ✨
    </Button>
  );
}
