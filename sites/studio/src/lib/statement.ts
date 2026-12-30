/** The withdrawal in words: what the page shows before the confirmation,
 *  and what the receipt repeats. */
export const statement = (v: { name: string; email: string; order: string }): string =>
  `Io, ${v.name}, comunico il recesso dal contratto per: ${v.order}. La ricevuta va a ${v.email}.`;
