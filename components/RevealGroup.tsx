"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function RevealGroup({ children }: { children: ReactNode }) {
  const group = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!group.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    group.current.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return <div ref={group} className="studio-showcase">{children}</div>;
}
