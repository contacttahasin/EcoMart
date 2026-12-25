import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found \u2014 EcoMarket",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
        This page could not be found
      </h1>
      <p className="mt-4 max-w-md text-base text-on-surface-variant">
        The page or product you are looking for may have moved or no longer
        exists. Browse the marketplace to find what you need.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to home
        </Link>
        <Link
          href="/deals"
          className="rounded-full border border-outline-variant px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          View today&apos;s deals
        </Link>
      </div>
    </main>
  );
}
