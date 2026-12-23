"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useState } from "react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (value) => {
    setVisible((current) => {
      const next = value > 500;
      return current === next ? current : next;
    });
  });

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#top"
          aria-label="Back to top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="fixed bottom-5 left-5 z-50 inline-flex size-11 items-center justify-center rounded-full border border-gold bg-background/90 text-foreground shadow-lg outline-none backdrop-blur focus-visible:ring-2 focus-visible:ring-gold sm:bottom-7 sm:left-7"
        >
          <ArrowUp aria-hidden="true" className="size-4 text-gold" />
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}
