"use client";
import { useRef, useState } from "react";
import { company } from "../lib/company";

export function Brand() {
  return (
    <a className="brand" href="/" aria-label={company.name + " home"}>
      {company.logo ? (
        <img src={company.logo} width="30" height="30" alt="" />
      ) : (
        <svg
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M2 10 13 4v9L2 19zm13-7 11-1v9l-11 6zM6 21l11-6v9L6 30zm13-7 11-6v9l-11 7z" />
        </svg>
      )}
      {company.name}
    </a>
  );
}
export default function Header({ homepage = false }: { homepage?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <Brand />
        <button
          ref={toggle}
          className="menu"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"} <span aria-hidden>☰</span>
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {(homepage ? [["Services", "#services"], ["Work", "#work"], ["About", "#about"], ["Contact", "#contact"]] : [["Services", "/services"], ["Work", "/work"], ["About", "/#about"], ["Insights", "/insights"], ["Contact", "/#contact"]]).map(([item, href]) => (
            <a
              key={item}
              className={item === "Contact" ? "contact-link" : ""}
              href={href}
              onClick={() => setOpen(false)}
            >
              {item}
              {item === "Contact" && <span aria-hidden>↗</span>}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

