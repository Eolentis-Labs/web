// Company details shown on the imprint and privacy pages.
// Only the name and the contact address are known from the site today (the footer of the front page says
// "Eolentis labs s.r.o." and the contact address is hello@eolentislabs.com). The rest has to come from the
// company register and is filled in by the company before the pages go live: `npm run build` with
// SITE_PUBLISH=1 (the deploy workflow sets it) refuses to build while a required field is empty.
export const company = {
  displayName: "Eolentis Labs",
  legalName: "Eolentis labs s.r.o.",
  email: "hello@eolentislabs.com",
  address: "", // registered office, as in the register
  registrationId: "", // company identification number (IČO)
  register: "", // the register and file number, for example "registered in the commercial register kept by ..., file C ..."
  vatId: "", // optional: leave empty if the company is not a VAT payer
  representative: "", // who represents the company
};

export const requiredCompanyFields = ["legalName", "email", "address", "registrationId", "register", "representative"] as const;

export function assertCompanyComplete(): void {
  if (process.env.SITE_PUBLISH !== "1") return;
  const missing = requiredCompanyFields.filter((k) => !company[k]);
  if (missing.length > 0) {
    throw new Error(`site/src/data/company.ts is incomplete (${missing.join(", ")}): fill it in before publishing the imprint.`);
  }
}
