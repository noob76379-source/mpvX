/**
 * @file why-mpvx.tsx
 * @description Explains mpvX's playback-first philosophy on the homepage.
 * @module components/sections/why-mpvx
 */

import { Play } from "lucide-react";

export function WhyMpvXSection() {
  return (
    <section
      aria-labelledby="why-mpvx-title"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 bg-background"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl rounded-3xl border border-foreground/10 bg-foreground/[0.03] px-6 py-12 text-center shadow-sm backdrop-blur-sm sm:px-12 sm:py-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Playback first. Nothing extra.
          </div>

          <h2
            id="why-mpvx-title"
            className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Why mpvX Exists
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Unlike REX Player, mpvX is built around one thing: watching videos.
            It avoids unnecessary extras like Shorts, feeds, and constant
            content updates, keeping the experience focused on playback—without
            the distractions.
          </p>

          <p className="mt-7 text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            Just playback, without the distractions.
          </p>
        </div>
      </div>
    </section>
  );
}
