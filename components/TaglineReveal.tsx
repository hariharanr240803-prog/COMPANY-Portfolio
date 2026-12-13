"use client";

import { useEffect, useRef, useState } from "react";

const TAGLINE_LINES = [
  "Less time moving information.",
  "More time moving your business forward.",
];

export default function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activated, setActivated] = useState<boolean[]>([]);
  const [motionEnabled, setMotionEnabled] = useState(false);

  const flatWords = TAGLINE_LINES.flatMap((line, lineIndex) =>
    line.split(" ").map((word, wordIndex) => ({
      key: `${lineIndex}-${wordIndex}`,
      word,
      lineIndex,
      isLastInLine: wordIndex === line.split(" ").length - 1,
    })),
  );

  useEffect(() => {
    const total = flatWords.length;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      setMotionEnabled(false);
      setActivated(Array(total).fill(true));
      return;
    }

    setMotionEnabled(true);
    setActivated(Array(total).fill(false));

    let timers: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisibleIndices: number[] = [];

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = (entry.target as HTMLElement).dataset.wordIndex;
          if (idxAttr === undefined) continue;
          const idx = Number(idxAttr);
          if (!Number.isNaN(idx)) {
            newlyVisibleIndices.push(idx);
          }
          observer.unobserve(entry.target);
        }

        if (newlyVisibleIndices.length === 0) return;

        newlyVisibleIndices.sort((a, b) => a - b);

        newlyVisibleIndices.forEach((wordIndex, batchOrder) => {
          const timerId = window.setTimeout(() => {
            setActivated((prev) => {
              if (prev[wordIndex]) return prev;
              const next = [...prev];
              next[wordIndex] = true;
              return next;
            });
          }, batchOrder * 55);
          timers.push(timerId);
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -18% 0px",
      },
    );

    wordRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };
  }, [flatWords.length]);

  let runningIndex = 0;

  return (
    <section className="tagline-section" aria-labelledby="tagline-heading">
      <div className="wrap">
        <div ref={containerRef} className="tagline-inner">
          <p className="eyebrow caption-3 tagline-label">A useful first step</p>
          <h2 id="tagline-heading" className="tagline-statement heading-2">
            {TAGLINE_LINES.map((line, lineIdx) => {
              const words = line.split(" ");
              return (
                <span key={lineIdx} className="tagline-line">
                  {words.map((word, wordIdx) => {
                    const currentIdx = runningIndex;
                    runningIndex += 1;
                    const isActive =
                      !motionEnabled || Boolean(activated[currentIdx]);

                    return (
                      <span key={`${lineIdx}-${wordIdx}`}>
                        <span
                          ref={(el) => {
                            wordRefs.current[currentIdx] = el;
                          }}
                          data-word-index={currentIdx}
                          className={`tagline-word ${isActive ? "is-active" : "is-dimmed"}`}
                        >
                          {word}
                        </span>
                        {wordIdx < words.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
