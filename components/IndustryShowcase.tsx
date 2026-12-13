import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import { industryAnchor } from "../lib/business";
import "./industry-showcase.css";

const cards = [
  {
    name: "Retail & E-commerce",
    photo: "retail",
    description:
      "Automated enquiries, order assistance and smarter customer experiences.",
    path: "M2 3h3l3 13h12l2-9H6 M9 20h1 M18 20h1",
  },
  {
    name: "Healthcare & Wellness",
    photo: "health",
    description: "Appointment enquiries and patient support.",
    path: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  },
  {
    name: "Education & Training",
    photo: "education",
    description: "Course discovery and admissions support.",
    path: "m2 9 10-5 10 5-10 5z M6 12v5l6 3 6-3v-5 M22 9v7",
  },
  {
    name: "Professional Services",
    photo: "office",
    description: "Lead management and client onboarding.",
    path: "M3 8h18v13H3z M8 8V4h8v4 M3 13h18 M10 13v2h4v-2",
  },
  {
    name: "Hospitality",
    photo: "hotel",
    description: "Guest enquiries and reservations.",
    path: "M2 5v16 M2 16h20v5 M5 10h5v4H5z M12 9h7q3 0 3 3v4H12z",
  },
  {
    name: "Real Estate",
    photo: "property",
    description: "Property enquiries and lead tracking.",
    path: "m2 11 10-9 10 9 M5 10v11h5v-7h4v7h5V10",
  },
  {
    name: "Startups & Local Businesses",
    target: "Startups & Entrepreneurs",
    photo: "local",
    description: "Business websites and custom software.",
    path: "M8 16c0-6 5-12 13-13 0 8-7 14-13 13z M8 10H4l-2 6h6 M14 16v4l-6 2v-6 M4 19l-2 3 M15 8h1",
  },
];

export default function IndustryShowcase() {
  return (
    <section
      id="industries"
      className="sector-showcase"
      aria-labelledby="sector-heading"
    >
      <div className="sector-inner">
        <header className="sector-header">
          <div>
            <p className="sector-label">Industries we help</p>
            <h2 id="sector-heading">
              Different businesses.
              <br />
              <em>Thoughtful technology.</em>
            </h2>
            <p className="sector-lead">
              Practical software and automation designed around the way
              businesses operate.
            </p>
          </div>
          <Link href="/industries">
            Explore industry applications <ArrowRightIcon />
          </Link>
        </header>
        <div className="sector-grid">
          {cards.map((card, i) => (
            <Link
              key={card.photo}
              className={"sector-card" + (i === 0 ? " sector-feature" : "")}
              href={"/industries#" + industryAnchor(card.target ?? card.name)}
            >
              <div className="sector-picture">
                <Image
                  src={"/industries/" + card.photo + ".webp"}
                  alt=""
                  fill
                  sizes={
                    i === 0
                      ? "(max-width: 900px) 92vw, 44vw"
                      : "(max-width: 600px) 92vw, (max-width: 900px) 44vw, 22vw"
                  }
                />
              </div>
              <span className="sector-icon">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d={card.path} />
                </svg>
                {i === 0 && "01 / Featured Industry"}
              </span>
              <div className="sector-caption">
                <h3>{card.name}</h3>
                <p>{card.description}</p>
                <span className="sector-arrow">
                  <ArrowRightIcon size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
