import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-[70rem] flex-col items-center justify-center px-5 text-center sm:px-8">
      <div className="mb-6 h-px w-14 bg-gold" aria-hidden="true" />
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
        404 · Page not found
      </p>
      <h1 className="mt-4 font-heading text-4xl font-medium sm:text-6xl">
        This path ends here.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page may have moved, or the address may be mistyped.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Return to the portfolio
      </Link>
    </main>
  );
}
