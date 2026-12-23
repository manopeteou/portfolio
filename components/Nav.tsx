"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ChatOpenButton } from "@/components/chat/ChatOpenButton";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Monogram() {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 54 44"
      role="img"
      aria-label="Manassé PETEOU monogram"
      className="h-9 w-11"
      fill="none"
    >
      <motion.path
        d="M5 35V9l11 15L27 9v26M31 35V9h8a9 9 0 0 1 0 18h-8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduceMotion ? 0 : 1.1, ease: "easeInOut" }}
      />
    </svg>
  );
}

function NavigationLinks({
  active,
  closeMenu,
  mobile = false,
}: {
  active: string;
  closeMenu: () => void;
  mobile?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {links.map(({ label, href }) => {
        const selected = active === href.slice(1);
        return (
          <a
            key={href}
            href={href}
            onClick={closeMenu}
            aria-current={selected ? "location" : undefined}
            className={`relative rounded-sm px-1 py-2 text-sm outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-gold ${
              selected ? "text-foreground" : "text-muted-foreground"
            } ${mobile ? "block w-full text-left text-base" : ""}`}
          >
            {label}
            {selected ? (
              <motion.span
                layoutId={mobile ? "mobile-nav-underline" : "desktop-nav-underline"}
                className="absolute inset-x-1 -bottom-px h-px bg-gold"
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                aria-hidden="true"
              />
            ) : null}
          </a>
        );
      })}
    </>
  );
}

export function Nav() {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled((current) => {
      const next = value > 12;
      return current === next ? current : next;
    });
  });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const { href } of links) {
      const target = document.querySelector(href);
      if (!target) continue;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(href.slice(1));
        },
        { rootMargin: "-25% 0px -65% 0px" },
      );
      observer.observe(target);
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled ? "border-border bg-background/85 backdrop-blur-xl" : "bg-background/60"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-[70rem] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          aria-label="Manassé PETEOU home"
          className="rounded-sm text-gold outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <Monogram />
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <NavigationLinks active={active} closeMenu={() => undefined} />
        </div>

        <div className="flex items-center gap-2">
          <ChatOpenButton compact />
          <ThemeToggle />
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border outline-none hover:border-gold focus-visible:ring-2 focus-visible:ring-gold md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <Menu aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-border bg-background/95 px-6 pb-4 pt-2 backdrop-blur-xl md:hidden"
          >
            <NavigationLinks
              active={active}
              mobile
              closeMenu={() => setMenuOpen(false)}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
