import Link from "next/link";
import { services } from "../lib/services";
import {
  ArrowUpRightIcon,
  GitBranchIcon,
  GlobeIcon,
  ShieldCheckIcon,
  SparkleIcon,
  ChatCircleIcon,
} from "./Icons";
import "./service-directory.css";
import ServicePreview from "./ServicePreview";

const icons = [
  GitBranchIcon,
  SparkleIcon,
  GlobeIcon,
  ShieldCheckIcon,
  ChatCircleIcon,
];
export default function ServiceDirectory({
  heading = "h3",
}: {
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <div className="services-grid">
      {services.map((service, index) => {
        const Icon = icons[index];
        return (
          <article
            className={"service-tile service-" + service.slug}
            key={service.slug}
          >
            <ServicePreview kind={index} />
            <span className="service-glyph">
              <Icon size={25} />
            </span>
            <Heading className="heading-5">{service.title}</Heading>
            <p>{service.description}</p>
            <ul>
              {service.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
            <Link href={"/services/" + service.slug}>
              {service.cta}
              <ArrowUpRightIcon size={16} />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
