"use client";

import { motion, useReducedMotion } from "motion/react";
import { Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChatOpenButton } from "@/components/chat/ChatOpenButton";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { profile } from "@/content/profile";
import { motionDurations } from "@/lib/motion";

export function ContactContent() {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const email = profile.links.email.replace(/^mailto:/, "");

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  async function copyEmail() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard access is unavailable.");
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setCopied(false);
      setCopyError(false);
    }, 2200);
  }

  return (
    <div className="mx-auto max-w-[45rem] text-center">
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduceMotion ? 0 : motionDurations.reveal, ease: "easeInOut" }}
        className="mb-12 h-px w-full origin-left bg-gold"
      />
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Have a good problem to solve?
      </p>
      <h2
        id="contact-title"
        className="font-heading text-4xl font-medium tracking-tight sm:text-6xl"
      >
        Let&apos;s build something.
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        Reach out about a project, a role, or just to say hello.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold bg-secondary px-5 py-2.5 text-sm font-medium outline-none transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Mail aria-hidden="true" className="size-4" />
          <span>{email}</span>
          <Copy aria-hidden="true" className="size-3.5 text-gold" />
        </button>
        <ChatOpenButton label="Ask my AI ✨" />
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-3 min-h-5 text-sm text-muted-foreground"
      >
        {copied ? "Copied" : copyError ? "Could not copy. Use the email link below." : ""}
      </p>

      <div className="mt-3">
        <QuickLinks includeEmail={false} />
      </div>
      <a
        href={profile.links.email}
        className="mt-4 inline-block rounded-sm text-sm text-muted-foreground underline decoration-gold underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-gold"
      >
        Open email app
      </a>
    </div>
  );
}
