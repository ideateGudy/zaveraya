import { siteConfig } from "@/config/site";

export interface WhatsAppParams {
  topic?: string;
  details?: Record<string, string | number | boolean | undefined>;
}

export function buildWhatsAppUrl({ topic, details }: WhatsAppParams = {}): string {
  const lines: string[] = [`Hello ${siteConfig.brandName},`];

  if (topic) {
    lines.push(`Topic: ${topic}`);
  }

  if (details) {
    for (const [key, value] of Object.entries(details)) {
      if (value === undefined || value === "") continue;
      const formatted = typeof value === "boolean" ? (value ? "Yes" : "No") : String(value);
      lines.push(`${key}: ${formatted}`);
    }
  }

  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
