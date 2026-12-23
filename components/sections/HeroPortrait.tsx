"use client";

import { motion, useReducedMotion } from "motion/react";
import { Photo } from "@/components/ui/Photo";
import { LocalClock } from "@/components/LocalClock";
import { profile } from "@/content/profile";

export function HeroPortrait() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <Photo
          image={profile.heroImage}
          sizes="(max-width: 1023px) 74vw, 42vw"
          priority
          className="aspect-[4/5] rounded-t-[48%] rounded-b-[2rem] shadow-[0_28px_90px_-40px_color-mix(in_srgb,var(--gold)_45%,transparent)]"
          imageClassName="hero-image-drift object-cover"
        />
      </motion.div>

      <div className="absolute left-0 top-[22%] -translate-x-1/4 rounded-2xl border border-white/30 bg-background/70 px-4 py-3 shadow-lg backdrop-blur-xl sm:-left-4 sm:px-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.17em] text-muted-foreground">
          Local time
        </p>
        <p className="mt-1 whitespace-nowrap font-medium">
          Lomé <span aria-hidden="true" className="text-gold">·</span>{" "}
          <LocalClock />
        </p>
      </div>

      <div className="absolute bottom-[13%] right-0 translate-x-1/4 rounded-full border border-white/30 bg-background/75 px-4 py-3 shadow-lg backdrop-blur-xl sm:-right-3">
        <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium sm:text-sm">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#9a9f6b] opacity-40 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#9a9f6b]" />
          </span>
          Open to remote
        </span>
      </div>
    </div>
  );
}
