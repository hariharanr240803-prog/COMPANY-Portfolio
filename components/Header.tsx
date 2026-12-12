"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company } from "../lib/company";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

export function Brand() {
  const pathname = usePathname();
  return (
    <Link
      className="brand title-2"
      href="/"
      aria-label={`${company.name} home`}
      aria-current={pathname === "/" ? "page" : undefined}
    >
      {company.logo ? (
        <img src={company.logo} width="28" height="28" alt="" />
      ) : (
        <svg
          className="brand-mark"
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M2 10 13 4v9L2 19zm13-7 11-1v9l-11 6zM6 21l11-6v9L6 30zm13-7 11-6v9l-11 7z" />
        </svg>
      )}
      <span>{company.name}</span>
    </Link>
  );
}

export default function Header({ homepage = false }: { homepage?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleResize = () => {
      if (window.innerWidth > 860) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const navItems = homepage
    ? [
        { label: "Services", href: "#services", routeMatch: "/services" },
        { label: "Work", href: "#work", routeMatch: "/work" },
        { label: "Insights", href: "/insights", routeMatch: "/insights" },
        { label: "About", href: "#about", routeMatch: "/#about" },
      ]
    : [
        { label: "Services", href: "/services", routeMatch: "/services" },
        { label: "Work", href: "/work", routeMatch: "/work" },
        { label: "Insights", href: "/insights", routeMatch: "/insights" },
        { label: "About", href: "/#about", routeMatch: "/#about" },
      ];

  const contactHref = homepage ? "#contact" : "/#contact";

  const isRouteActive = (routeMatch: string) => {
    if (routeMatch.startsWith("/#")) return false;
    return pathname === routeMatch || pathname.startsWith(`${routeMatch}/`);
  };

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <header className="site-header">
        <div className="wrap">
          <div className="header-bar">
            <Brand />
            <nav className="desktop-nav" aria-label="Main navigation">
              {navItems.map((item) => {
                const active = isRouteActive(item.routeMatch);
                return (
                  <Link
                    key={item.label}
                    className="nav-link title-4"
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link className="btn-primary button-sm nav-cta" href={contactHref}>
                <span>Contact</span>
                <ArrowUpRightIcon size={16} />
              </Link>
            </nav>

            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle button-sm"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((prev) => !prev)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="mobile-drawer-nav" aria-label="Mobile navigation">
          {navItems.map((item, index) => {
            const active = isRouteActive(item.routeMatch);
            const delayMs = open ? Math.min(index * 60, 360) : 0;
            return (
              <Link
                key={item.label}
                className="mobile-drawer-link title-2"
                href={item.href}
                tabIndex={open ? 0 : -1}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: `${delayMs}ms` }}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowRightIcon size={18} />
              </Link>
            );
          })}
          <Link
            className="mobile-drawer-link btn-primary button-md mobile-drawer-cta"
            href={contactHref}
            tabIndex={open ? 0 : -1}
            style={{
              transitionDelay: `${open ? Math.min(navItems.length * 60, 360) : 0}ms`,
            }}
            onClick={() => setOpen(false)}
          >
            <span>Discuss your project</span>
            <ArrowUpRightIcon size={18} />
          </Link>
        </nav>
      </div>
    </div>
  );
}
