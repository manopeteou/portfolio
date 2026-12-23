import { AmbientLayer } from "@/components/effects/AmbientLayer";
import { HeroCopy } from "@/components/sections/HeroCopy";
import { HeroPortrait } from "@/components/sections/HeroPortrait";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate grid min-h-[calc(100svh-4rem)] items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-12"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[3rem] bg-[radial-gradient(ellipse_at_68%_38%,color-mix(in_srgb,var(--primary)_17%,transparent),transparent_58%)]" />
      <AmbientLayer />
      <div className="relative z-10 order-2 lg:order-1">
        <HeroCopy />
      </div>
      <div className="relative z-10 order-1 mx-auto w-[min(74%,22rem)] lg:order-2 lg:w-full lg:max-w-[31rem]">
        <HeroPortrait />
      </div>
    </section>
  );
}
