import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ZAVÉRAYA",
  description:
    "Learn about ZAVÉRAYA — our story, our team, and our approach to event decoration and production.",
};

export default function AboutPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        About ZAVÉRAYA
      </h1>
      <p className="text-[color:var(--text-secondary)] max-w-xl">
        Our story, studio and team — full page coming at T17.
      </p>
    </div>
  );
}
