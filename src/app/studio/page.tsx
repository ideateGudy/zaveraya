import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio & Configurator",
  description:
    "Design your occasion in the ZAVÉRAYA virtual studio — choose palette, florals, lighting and guest scale.",
};

export default function StudioPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        The Studio
      </h1>
      <p className="text-[color:var(--text-secondary)] max-w-xl">
        Virtual configurator and 360° walkthroughs coming at T12–T14.
      </p>
    </div>
  );
}
