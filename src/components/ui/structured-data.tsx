import { siteOrigin } from "@/config/origin";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  if (!siteOrigin) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c"),
      }}
    />
  );
}
