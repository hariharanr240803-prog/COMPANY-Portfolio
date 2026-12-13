import { company } from "./company";

export function getContactChannels() {
  const email = company.email.trim();
  const number = company.whatsapp.trim().replace(/[\s()+-]/g, "");
  return {
    email: /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : "",
    whatsapp: /^[1-9]\d{6,14}$/.test(number) ? number : "",
  };
}
