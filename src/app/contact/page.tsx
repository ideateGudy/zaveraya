import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach ZAVÉRAYA by WhatsApp, email or book a discovery call to discuss your upcoming event.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        Get in touch
      </h1>
      <p className="text-[color:var(--text-secondary)] max-w-xl">
        Enquiry forms and discovery call booking coming at T15.
      </p>
    </div>
  );
}
