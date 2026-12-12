export const company = {
  name: "[Company Name]",
  domain: "", // Full public URL when the site launches.
  logo: "",
  email: "",
  whatsapp: "", // International number, digits only.
  members: [] as { name: string; photo?: string }[],
  // Add only confirmed studio products. Complete entries appear on the homepage.
  products: [] as { name: string; audience: string; status: string }[],
};
