import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { QuickLinks } from "@/components/sections/QuickLinks";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-svh flex-col items-center justify-center py-16 text-center"
    >
      <div className="mb-8 h-px w-14 bg-gold" aria-hidden="true" />
      <h1
        id="hero-title"
        className="font-heading text-4xl font-medium tracking-tight sm:text-6xl"
      >
        {profile.name}
      </h1>
      <p className="mt-4 text-lg font-medium sm:text-xl">{profile.title}</p>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
        {profile.subtitle}
      </p>

      <div className="mt-6 space-y-2 text-sm text-muted-foreground sm:text-base">
        <p>{profile.location}</p>
        <p>{profile.availability}</p>
      </div>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <QuickLinks />
        <Button asChild className="rounded-full">
          {/* TODO: Connect this link to the AI assistant when chat is implemented. */}
          <a href="#assistant">Chat with my AI ✨</a>
        </Button>
      </div>
    </section>
  );
}
