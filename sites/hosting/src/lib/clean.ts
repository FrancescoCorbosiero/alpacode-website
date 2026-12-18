/** A typed name, as an address: lowercase, no scheme, no www, no path. */
export const cleanDomain = (v: string): string =>
  v
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[/?#].*$/, "")
    .replace(/\s+/g, "");
