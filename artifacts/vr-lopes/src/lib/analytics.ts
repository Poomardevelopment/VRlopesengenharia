"use client";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }
}

export function trackMetaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;
  if (typeof window.fbq === "function") {
    window.fbq("track", eventName, params ?? {});
  }
}

export function trackLead(source: string, area?: string) {
  trackEvent("generate_lead", {
    lead_source: source,
    ...(area ? { service_area: area } : {}),
  });
  trackMetaEvent("Lead", {
    content_name: source,
    ...(area ? { content_category: area } : {}),
  });
}

export function trackContactClick(
  channel: "whatsapp" | "phone" | "email",
  pagePath: string,
) {
  trackEvent(`${channel}_click`, {
    contact_channel: channel,
    page_path: pagePath,
  });
  trackMetaEvent("Contact", {
    content_name: channel,
    content_category: pagePath,
  });
}
