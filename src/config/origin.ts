function configuredOrigin() {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && url.pathname === "/" && !url.search && !url.hash &&
        !url.username && !url.password && url.hostname.includes(".") && !url.hostname.endsWith(".localhost")) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export const siteOrigin = configuredOrigin();
export const siteIndexable = Boolean(
  siteOrigin && process.env.SITE_INDEXABLE === "true" && process.env.NODE_ENV === "production" &&
  (!process.env.CONTEXT || process.env.CONTEXT === "production") &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"),
);
