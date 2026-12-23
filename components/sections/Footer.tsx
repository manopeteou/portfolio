import { profile } from "@/content/profile";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { BackToTop } from "@/components/BackToTop";
import { LocalClock } from "@/components/LocalClock";

export function Footer() {
  return (
    <footer className="space-y-6 pb-10 text-center">
      <div className="h-px w-full bg-gold" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">
        © 2026 {profile.name}
      </p>
      <QuickLinks />
      <p className="text-sm text-muted-foreground">
        Local time in Lomé: <LocalClock />
      </p>
      <p className="text-sm text-muted-foreground">
        Built with Next.js and a lot of coffee
      </p>
      <BackToTop />
    </footer>
  );
}
