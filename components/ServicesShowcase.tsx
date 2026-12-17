import Link from "next/link";
import { ArrowUpRightIcon } from "./Icons";
import { services } from "../lib/services";
import "./services-showcase.css";

const examples: Record<string, string> = {
  "ai-automation": "Route new enquiries to the right inbox and flag requests that need a person’s attention.",
  "ai-agents": "Draft replies from approved information and send them to your team for review.",
  "business-websites": "Give visitors a clear service directory and an enquiry form that saves their request.",
  "secure-websites": "Discuss an authorised review of access rules and form validation, with prioritised findings.",
  "custom-software": "Track requests, approvals and handovers in a web application built for your team.",
};

export default function ServicesShowcase() {
  const rows = services.map(({ slug, title }) => ({
    title, link: "/services/" + slug, description: examples[slug],
  }));
  rows.push({
    title: "Digital Solutions for Growth", link: "#solutions",
    description: "Try a booking form, an enquiry workflow or a support assistant with sample data.",
  });
  return (
    <section className="wrap band service-rows" id="services" aria-labelledby="service-title">
      <header className="studio-heading">
        <h2 id="service-title">Our services<em>.</em></h2>
        <Link href="/services">Explore all services <ArrowUpRightIcon size={18} /></Link>
      </header>
      {rows.map(({ title, link, description }, index) => (
        <Link className="service-line" key={link} href={link}>
          <small>{String(index + 1).padStart(2, "0")}</small>
          <h3>{title}</h3>
          <p>{description}</p>
          <span><ArrowUpRightIcon size={21} /></span>
        </Link>
      ))}
    </section>
  );
}
