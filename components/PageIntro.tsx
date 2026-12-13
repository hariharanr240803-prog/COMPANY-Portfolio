import Link from "next/link";
import { ArrowUpRightIcon } from "./Icons";
export function PageIntro({
  title,
  label,
  description,
}: {
  title: string;
  label: string;
  description: string;
}) {
  return (
    <header className="inner-title">
      <p className="section-kicker">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
export function StartProject() {
  return (
    <Link className="btn-primary button-sm" href="/contact">
      Start a Project <ArrowUpRightIcon size={16} />
    </Link>
  );
}
