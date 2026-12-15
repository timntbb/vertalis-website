"use client";

import type { CSSProperties, ReactNode } from "react";

export default function PracticePanel({ index, children }: { index: number; children: ReactNode }) {
  return (
    <details
      name="practices"
      style={{ "--column": index } as CSSProperties}
      onToggle={({ currentTarget: panel }) => {
        const grid = panel.parentElement;
        if (!grid) return;
        if (!panel.open) {
          // A sibling opening also fires a close event. Let the new panel take priority.
          if (!grid.querySelector("details[open]")) {
            grid.scrollIntoView({ block: "nearest", behavior: "instant" });
          }
          return;
        }
        // Reveal the choices with the smallest movement that keeps the trigger visible.
        const inset = parseFloat(getComputedStyle(panel).scrollMarginTop);
        const fits = panel.offsetHeight + inset <= window.innerHeight;
        panel.scrollIntoView({ block: fits ? "nearest" : "start", behavior: "instant" });
      }}
    >
      {children}
    </details>
  );
}
