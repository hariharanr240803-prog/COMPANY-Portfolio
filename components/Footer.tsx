import Link from "next/link";
import { company, navigation } from "../lib/company";
import { getContactChannels } from "../lib/contact";
import { services } from "../lib/services";
import { Brand } from "./Header";

export default function Footer() {
  const channels = getContactChannels();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-layout">
          <div>
            <Brand />
            <p>
              Software, AI assistants and workflow automation for small
              businesses and growing teams.
            </p>
            <div className="footer-contact">
              <Link href="/contact">Start a Project ↗</Link>
              {channels.email && (
                <a href={"mailto:" + channels.email}>{channels.email}</a>
              )}
              {channels.whatsapp && (
                <a href={"https://wa.me/" + channels.whatsapp}>
                  Contact on WhatsApp
                </a>
              )}
            </div>
          </div>
          <nav aria-label="Explore the company">
            <h2>Explore</h2>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Our services">
            <h2>Services</h2>
            {services.map((item) => (
              <Link key={item.slug} href={"/services/" + item.slug}>
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-meta caption-2">
          <p>
            © {new Date().getFullYear()} {company.name}
          </p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
