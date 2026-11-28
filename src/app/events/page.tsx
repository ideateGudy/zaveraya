import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse all ZAVÉRAYA event styles — weddings, corporate galas, private dinners, naming ceremonies and memorials.",
};

export default function EventsPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        Event Styles
      </h1>
      <p className="text-[color:var(--text-secondary)] max-w-xl">
        Browse our full catalogue of styled occasions. Full catalogue listing
        coming at T10.
      </p>
    </div>
  );
}
