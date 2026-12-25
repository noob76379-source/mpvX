/**
 * @file why-mpvx.tsx
 * @description Explains mpvX's playback-first philosophy on the homepage.
 * @module components/sections/why-mpvx
 */

export function WhyMpvXSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-16 bg-background">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">
          Why mpvX Exists
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Unlike REX Player, mpvX focuses on video playback without unnecessary
          extras such as Shorts or daily updates.
        </p>
        <p className="mt-5 text-lg font-semibold text-foreground">
          Just playback, without the distractions.
        </p>
      </div>
    </section>
  );
}
