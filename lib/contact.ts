import { company } from "./company";

export type PrimaryContactAction = {
  kind: "email" | "whatsapp" | "brief";
  label: string;
  href: string;
  download: boolean;
  external: boolean;
};

/**
 * Sanitizes configured company email and WhatsApp values without inventing defaults.
 */
export function getContactChannels() {
  const email = company.email.trim();
  const whatsappDigits = company.whatsapp.replace(/\D/g, "");
  return {
    email: email.includes("@") ? email : "",
    whatsapp: whatsappDigits,
  };
}

/**
 * Resolves the single primary conversion action for both the hero and final CTA.
 */
export function getPrimaryContactAction(): PrimaryContactAction {
  const { email, whatsapp } = getContactChannels();

  if (email) {
    return {
      kind: "email",
      label: "Discuss your project",
      href: `mailto:${email}?subject=${encodeURIComponent("Project brief")}`,
      download: false,
      external: false,
    };
  }

  if (whatsapp) {
    return {
      kind: "whatsapp",
      label: "Discuss on WhatsApp",
      href: `https://wa.me/${whatsapp}`,
      download: false,
      external: true,
    };
  }

  return {
    kind: "brief",
    label: "Download project brief",
    href: "/project-brief.txt",
    download: true,
    external: false,
  };
}
