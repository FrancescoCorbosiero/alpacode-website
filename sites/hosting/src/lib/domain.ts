/* The hero's domain field: what you type appears in the scene (the
   address bar, the mailbox), so the site you want is the one going
   online. Empty, the scene goes back to its example. */

import { cleanDomain } from "./clean";

const input = document.querySelector<HTMLInputElement>("[data-domain] input");
const mirrors = [...document.querySelectorAll<HTMLElement>("[data-domain-mirror]")];
if (input && mirrors.length) {
  const scene = document.querySelector<HTMLElement>(".hs-scene");
  input.addEventListener("input", () => {
    const name = cleanDomain(input.value);
    scene?.classList.add("is-typed");
    mirrors.forEach((m) => (m.textContent = name || m.dataset.fallback || ""));
  });
}
