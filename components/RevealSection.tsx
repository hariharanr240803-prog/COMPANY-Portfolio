"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const homePanels = [
  ".filter-bar", ".demo-lab", ".sector-card", ".tech-list > div",
  ".faq-list > details",
].map(selector => ".studio-hero ~ section " + selector);

const targets = [
  ...homePanels, ".studio-hero ~ #about > div:first-child",
  ".section-intro:not(#contact > *)", ".sector-header", ".studio-heading", ".work-file", ".project-card",
  ".case-image", ".service-line", ".service-tile", ".process-list > li",
  ".principles > article", ".detail-stack > .detail-group",
  "#contact", ".contact-form-wrap", ".footer-layout > *", ".footer-meta > *",
].join(", ");

const sweeps = [
  "#work", "#services", "#solutions", "#technology", ".sector-inner",
  ".warm-band", ".tagline-section", "#about", ".soft-band", "#contact", ".site-footer",
  ".company-main .gallery", ".services-grid", ".detail-layout",
  ".industry-list", ".article-index", ".contact-form-wrap",
].join(", ");

// One observer per visit. Content stays visible until an entrance actually runs.
export function PageReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>([targets, sweeps].join(", "));
    if (!("IntersectionObserver" in window) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach(node => {
        if (node.matches(sweeps)) node.dataset.sweep = "";
      });
      return () => nodes.forEach(node => { delete node.dataset.sweep; });
    }

    const observer = new IntersectionObserver(entries => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .04) continue;
        const item = entry.target as HTMLElement;
        // Wait for enough of the artwork to be visible before its single pass.
        if (item.matches(".site-footer, .work-file") && entry.intersectionRatio < .2) continue;
        observer.unobserve(item);
        if (item.matches(sweeps)) item.dataset.sweep = "";
        if (!item.matches(targets) || item.matches(":focus-within") || item.getBoundingClientRect().bottom <= 0) continue;
        // Group only items arriving together so later rows never wait on earlier ones.
        item.style.setProperty("--enter-order", String(Math.min(order++, 3)));
        item.dataset.enter = "in-place";
      }
    }, { threshold: [.04, .2] });

    nodes.forEach(node => observer.observe(node));
    return () => {
      observer.disconnect();
      nodes.forEach(node => {
        delete node.dataset.sweep;
        delete node.dataset.enter;
        node.style.removeProperty("--enter-order");
      });
    };
  }, [pathname]);

  return null;
}
