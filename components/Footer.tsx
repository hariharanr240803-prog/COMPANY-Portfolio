import Link from "next/link";
import { company } from "../lib/company";
import { Brand } from "./Header";

export default function Footer({ homepage = false }: { homepage?: boolean } = {}) {
  const navLinks = [
    { label: "Services", href: homepage ? "#services" : "/services" },
    { label: "Work", href: homepage ? "#work" : "/work" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: homepage ? "#about" : "/#about" },
    { label: "Contact", href: homepage ? "#contact" : "/#contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Brand />
        <nav className="footer-nav" aria-label="Footer navigation">
          {navLinks.map((item) => (
            <Link key={item.label} className="footer-link body-5" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="footer-meta caption-2">
          <p>{company.name} · Business websites, workflow automation and scoped security reviews.</p>
          <div className="footer-legal">
            <Link className="footer-link caption-1" href="/privacy">
              Privacy policy
            </Link>
            <Link className="footer-link caption-1" href="/terms">
              Terms of use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
