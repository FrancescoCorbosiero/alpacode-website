/* Structured data: the company behind the site, the service and its
   price, the trail of a page. */
import { business } from "@shared/data/business";
import { HOSTING } from "../data/site";
import { PLAN } from "../data/plan";

export const organization = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: business.name,
  brand: HOSTING.name,
  url: HOSTING.origin,
  email: business.email,
  vatID: business.vat,
});

export const service = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: HOSTING.name,
  serviceType: "Web hosting",
  areaServed: "IT",
  provider: { "@type": "Organization", name: business.name },
  offers: {
    "@type": "Offer",
    priceCurrency: "EUR",
    price: PLAN.price,
    priceSpecification: { "@type": "UnitPriceSpecification", price: PLAN.price, priceCurrency: "EUR", unitCode: "MON", valueAddedTaxIncluded: true },
  },
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: new URL(it.path, HOSTING.origin).href,
  })),
});
