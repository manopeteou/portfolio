"use client";

import { motion, useReducedMotion } from "motion/react";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { ChatOpenButton } from "@/components/chat/ChatOpenButton";
import { profile } from "@/content/profile";
import { fadeUpVariants, motionDurations, motionEasing } from "@/lib/motion";

export function HeroCopy() {
  const reduceMotion = useReducedMotion();
  const nameParts = profile.name.split(" ");

  return (
    <div className="mx-auto max-w-[42rem] text-center lg:mx-0 lg:text-left">
      <div className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
        <span className="h-px w-12 bg-gold" aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Design · Build · Ship
        </span>
      </div>
      <h1
        id="hero-title"
        className="font-heading text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl"
      >
        {nameParts.map((part, index) => (
          <motion.span
            key={part}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : motionDurations.reveal,
              delay: reduceMotion ? 0 : index * 0.12,
              ease: motionEasing.standard,
            }}
            className="mr-[0.2em] inline-block last:mr-0"
          >
            {part}
          </motion.span>
        ))}
      </h1>

      <p className="mt-5 text-lg font-medium sm:text-xl">
        Full-Stack Developer &amp;{" "}
        <span className="relative inline-block whitespace-nowrap">
          AI Builder
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 124 12"
            preserveAspectRatio="none"
            className="absolute -bottom-2 left-0 h-2.5 w-full text-gold"
          >
            <motion.path
              d="M2 9C31 3 82 2 122 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: reduceMotion ? 0 : motionDurations.reveal,
                delay: reduceMotion ? 0 : 0.4,
                ease: "easeInOut",
              }}
            />
          </motion.svg>
        </span>
      </p>
      <motion.p
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={{ duration: reduceMotion ? 0 : motionDurations.standard }}
        className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg lg:mx-0"
      >
        {profile.subtitle}
      </motion.p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground lg:justify-start">
        <span>{profile.location}</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
        <span>{profile.availability}</span>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
        <QuickLinks />
        <ChatOpenButton label="Chat with my AI ✨" />
      </div>
    </div>
  );
}
