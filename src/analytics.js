// A single delegated listener covers current and future affiliate links.
document.addEventListener("click", (event) => {
  const link = event.target instanceof Element
    ? event.target.closest('a[rel~="sponsored"]')
    : null;
  if (!link || typeof window.gtag !== "function") return;

  const destination = new URL(link.href, window.location.href);
  if (destination.origin === window.location.origin) return;

  window.gtag("event", "affiliate_click", {
    link_url: destination.href,
    link_domain: destination.hostname,
    page_location: window.location.href,
  });
});
