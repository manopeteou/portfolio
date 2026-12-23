"use client";

import { motion, useReducedMotion } from "motion/react";
import { Photo } from "@/components/ui/Photo";
import { profile } from "@/content/profile";

const facts = ["Based in Lomé", "Open to remote", "Building AI products"];

export function AboutContent() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid items-center gap-10 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
      <motion.div
        initial={{ opacity: 0, rotate: 0, y: 12 }}
        whileInView={{ opacity: 1, rotate: reduceMotion ? 0 : -2, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.55 }}
        className="relative mx-auto w-[min(80%,26rem)] md:w-full"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-3 -right-3 inset-3 rounded-[1.5rem] border border-gold/70"
        />
        <Photo
          image={profile.aboutImage}
          sizes="(max-width: 767px) 80vw, 36vw"
          className="aspect-[4/3] rounded-[1.5rem]"
        />
      </motion.div>

      <div className="max-w-[44rem]">
        <div className="space-y-4 text-base leading-7 text-muted-foreground">
          {profile.about.map((paragraph, index) => (
            <p key={`${index}-${paragraph}`}>{paragraph}</p>
          ))}
        </div>
        <ul aria-label="Quick facts" className="mt-7 flex flex-wrap gap-2.5">
          {facts.map((fact, index) => (
            <motion.li
              key={fact}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              className="rounded-full border border-gold/60 bg-secondary px-3.5 py-2 text-sm font-medium"
            >
              {fact}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
