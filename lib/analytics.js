/**
 * Privacy-conscious CTA click tracking helper.
 * Only fires when a privacy-first analytics provider (e.g., Plausible)
 * is explicitly configured and the browser does not have Do-Not-Track enabled.
 */

export function trackCtaClick(eventName, details = {}) {
  if (typeof window === "undefined") return;

  const dnt =
    navigator.doNotTrack === "1" ||
    window.doNotTrack === "1" ||
    navigator.msDoNotTrack === "1";
  if (dnt) return;

  if (
    process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN &&
    typeof window.plausible === "function"
  ) {
    window.plausible(eventName, { props: details });
  }
}
