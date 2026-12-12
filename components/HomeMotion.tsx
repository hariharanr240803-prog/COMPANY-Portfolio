"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function MovingLight() {
  const [paused, setPaused] = useState(false);
  return <>
    <div className="moving-light" data-paused={paused} aria-hidden="true"><div /></div>
    <button className="motion-control" type="button" aria-label="Pause background motion" aria-pressed={paused} onClick={() => setPaused(!paused)}>
      <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{paused ? "Resume motion" : "Pause motion"}
    </button>
  </>;
}

export function WorkflowSequence({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!list.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);
  return <ol ref={list} className="flow-diagram" data-visible={visible}>{children}</ol>;
}
