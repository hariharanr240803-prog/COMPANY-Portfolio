"use client";
import { useState } from "react";
import { DemoScreen, demoTitles } from "./ConceptDemos";
import type { DemoKind } from "../lib/projects";
import { ArrowRightIcon } from "./Icons";

const options: DemoKind[] = ["workflow", "support", "documents", "website"];
export default function HomepageDemos() {
  const [selected, setSelected] = useState<DemoKind>("workflow");
  return (
    <div className="demo-lab">
      <div
        className="demo-picker"
        role="group"
        aria-label="Choose a demonstration"
      >
        {options.map((kind) => (
          <button
            key={kind}
            aria-pressed={kind === selected}
            onClick={() => setSelected(kind)}
          >
            {demoTitles[kind]}
            <ArrowRightIcon size={16} />
          </button>
        ))}
      </div>
      <DemoScreen kind={selected} key={selected} />
    </div>
  );
}
