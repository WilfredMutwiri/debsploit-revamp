/**
 * Lightweight analytics. Set VITE_GA_ID (e.g. G-XXXXXXX) in .env to enable Google Analytics 4.
 * Tracks the conversions the playbook asks us to measure: enquiries, demo bookings, WhatsApp and call clicks.
 */
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID as string | undefined;
  if (!id || typeof window === "undefined" || window.gtag) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false });
}

export function trackPageView(path: string, title: string) {
  window.gtag?.("event", "page_view", { page_path: path, page_title: title });
}

export type ConversionEvent =
  | "whatsapp_click"
  | "call_click"
  | "email_click"
  | "demo_cta_click"
  | "quote_cta_click"
  | "enquiry_submit"
  | "trial_click"
  | "product_site_click";

export function track(event: ConversionEvent, params: Record<string, string> = {}) {
  window.gtag?.("event", event, params);
}
