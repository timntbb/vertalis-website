import { useId } from "react";
import styles from "@/app/home.module.css";

export default function Layers({ active }: { active: number }) {
  const id = useId();
  const slabId = `${id}-slab`;
  const litId = `${id}-lit`;

  return (
    <svg className={styles.layers} viewBox="0 0 360 350" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={slabId} x2="1" y2="1">
          <stop stopColor="var(--home-metal)" />
          <stop offset="1" stopColor="var(--home-background)" />
        </linearGradient>
        <linearGradient id={litId} x2="1" y2="1">
          <stop stopColor="var(--home-primary)" />
          <stop offset="1" stopColor="var(--home-deep)" />
        </linearGradient>
      </defs>
      <path
        d="M180 0V350 M52 25V325 M308 25V325 M0 165L360 345 M0 345L360 165 M0 180L360 0 M0 0L360 180"
        stroke="currentColor"
        opacity=".3"
      />
      {[4, 3, 2, 1, 0].map((layer) => (
        <g
          key={layer}
          transform={`translate(180 ${85 + layer * 43})`}
          className={active === layer ? styles.lit : undefined}
          stroke="currentColor"
          strokeLinejoin="round"
        >
          <path d="M-128 0V9L0 73 128 9V0Z" fill="var(--home-background)" />
          <path d="M-128 0L0 -64 128 0 0 64Z" fill={`url(#${active === layer ? litId : slabId})`} />
          {Array.from({ length: 15 }, (_, line) => (
            <path
              key={line}
              d={`M${-120 + line * 8} ${-4 - line * 4}l128 64 M${120 - line * 8} ${-4 - line * 4}l-128 64`}
              opacity=".18"
              strokeWidth=".65"
            />
          ))}
          <path d="M0 64V73" />
          {[-128, 0, 128].map((x) => (
            <circle key={x} cx={x} cy={x ? 0 : 64} r="2" fill="currentColor" />
          ))}
        </g>
      ))}
    </svg>
  );
}
