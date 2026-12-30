/* ============================================================
   Buying on the site (data/products.ts, Checkout). A [data-checkout]
   link opens the provider's own page (Stripe, Gumroad), which brings
   the buyer back to /grazie/. This only counts the click.
   ============================================================ */
import { track } from "./consent";

document.addEventListener("click", (e) => {
  const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[data-checkout]") : null;
  if (a) track("checkout", { provider: a.dataset.checkout ?? "", offer: a.dataset.offer ?? "" });
});
