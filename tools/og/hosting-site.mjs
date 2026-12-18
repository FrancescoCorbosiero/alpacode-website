/* ============================================================
   Alpacode Hosting's share card — rendered by render.mjs into
   sites/hosting/public/og-hosting-site.png (1200×630). Not to be
   confused with tools/og/og-hosting.svg, the house's card for
   /per-chi-fa-siti/hosting.

   The card says what the home says: the title, the fee, and the
   scene's address bar with its lock closed and the light on. Copy in
   step with sites/hosting/src/data/home.ts and plan.ts.
   ============================================================ */

/** @typedef {{ name: string, lines: string[], foot: string, domain: string }} HostingCard */

/** @type {HostingCard[]} */
export const HOSTING_SITE_CARDS = [
  {
    name: "og-hosting-site",
    lines: ["IL TUO SITO,", "ONLINE.", "LO TENIAMO", "NOI."],
    foot: "Sito · dominio · email — 24 € al mese",
    domain: "latuaattivita.it",
  },
];

const PAPER = "#F0F3F9";
const INK = "#0B0E14";
const MUTE = "#465065";
const RULE = "#D3DAE6";
const SIGNAL = "#1FD18B";
const SIGNAL_INK = "#0B7A50";

/** @param {HostingCard} c */
export function hostingSiteSvg(c) {
  const rack = Array.from({ length: 15 }, (_, i) => `<rect x="0" y="${43 + i * 44}" width="1200" height="1" fill="${INK}" fill-opacity="0.05"/>`).join("");
  const title = c.lines
    .map((l, i) => `<text x="72" y="${208 + i * 72}" font-family="Archivo Black" font-size="68" letter-spacing="-1.5" fill="${INK}">${l}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  ${rack}
  <text x="72" y="104" font-family="Archivo Black" font-size="30" fill="${INK}">ALPACODE</text>
  <rect x="262" y="78" width="150" height="34" fill="${INK}"/>
  <circle cx="282" cy="95" r="6" fill="${SIGNAL}"/>
  <text x="296" y="102" font-family="JetBrains Mono" font-size="17" letter-spacing="1" fill="${PAPER}">HOSTING</text>
  ${title}
  <rect x="72" y="500" width="34" height="5" fill="${SIGNAL}"/>
  <text x="120" y="510" font-family="Manrope" font-weight="800" font-size="26" fill="${INK}">${c.foot}</text>
  <text x="72" y="574" font-family="JetBrains Mono" font-size="22" fill="${MUTE}">hosting.alpacode.it</text>

  <g transform="translate(760 150)">
    <rect x="16" y="16" width="370" height="300" fill="${INK}"/>
    <rect x="0" y="0" width="370" height="300" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>
    <line x1="0" y1="62" x2="370" y2="62" stroke="${INK}" stroke-width="3"/>
    <circle cx="24" cy="31" r="6" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="44" cy="31" r="6" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="64" cy="31" r="6" fill="none" stroke="${INK}" stroke-width="2.5"/>
    <rect x="86" y="14" width="268" height="34" fill="${PAPER}"/>
    <rect x="98" y="31" width="13" height="10" fill="${SIGNAL_INK}"/>
    <path d="M100.5 31 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="${SIGNAL_INK}" stroke-width="2.5"/>
    <text x="122" y="38" font-family="JetBrains Mono" font-size="17" fill="${INK}">${c.domain}</text>
    <rect x="24" y="88" width="70" height="9" fill="${INK}"/>
    <rect x="230" y="88" width="116" height="9" fill="${RULE}"/>
    <rect x="24" y="122" width="270" height="24" fill="${INK}"/>
    <rect x="24" y="158" width="190" height="11" fill="${RULE}"/>
    <rect x="24" y="186" width="104" height="28" fill="${SIGNAL}"/>
    <rect x="24" y="232" width="100" height="44" fill="${PAPER}" stroke="${RULE}"/>
    <rect x="135" y="232" width="100" height="44" fill="${PAPER}" stroke="${RULE}"/>
    <rect x="246" y="232" width="100" height="44" fill="${PAPER}" stroke="${RULE}"/>
    <rect x="232" y="284" width="120" height="34" fill="${INK}"/>
    <circle cx="252" cy="301" r="6" fill="${SIGNAL}"/>
    <text x="266" y="307" font-family="JetBrains Mono" font-size="16" letter-spacing="1" fill="${PAPER}">ONLINE</text>
  </g>
</svg>`;
}
