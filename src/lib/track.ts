import { readConsent } from "@/lib/consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a Google Analytics event, only if the visitor accepted audience measurement. */
export const track = (event: string, params: Record<string, string> = {}) => {
  if (readConsent() !== "granted") return;
  window.hnLoadAnalytics?.(); // no-op once loaded; the event must come after the GA config
  window.gtag?.("event", event, params);
};

/** Counts clicks on every phone and e-mail link of the site. */
export const trackContactLinks = () =>
  document.addEventListener("click", (event) => {
    const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
    if (href.startsWith("tel:")) track("phone_click", { page_path: window.location.pathname });
    if (href.startsWith("mailto:")) track("email_click", { page_path: window.location.pathname });
  });
