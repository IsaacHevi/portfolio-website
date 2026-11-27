export type AnalyticsEvent = "service_page_visit" | "case_study_visit" | "contact_cta_click" | "inquiry_success";

export function trackEvent(event: AnalyticsEvent, path: string) {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return;
  void fetch("/api/analytics", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, path }),
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
  }).catch(() => {});
}

declare global {
  interface Navigator { globalPrivacyControl?: boolean }
}
