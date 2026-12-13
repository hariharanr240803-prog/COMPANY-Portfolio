export const company = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME?.trim() || "[Company Name]",
  domain: "",
  logo: "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "",
  members: [] as { name: string; role: string; photo?: string }[],
  introduction:
    "We help small businesses and growing companies simplify operations, automate everyday tasks and establish a stronger digital presence through intelligent software solutions.",
  budgets: [
    "Still exploring",
    "Below ₹50,000",
    "₹50,000–₹1,50,000",
    "₹1,50,000–₹5,00,000",
    "Above ₹5,00,000",
  ],
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];
