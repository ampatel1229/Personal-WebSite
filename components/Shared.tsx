import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import paths from "@/data/paths.json";
export function Brand({ name }: { name: string }) {
  if (name === "LinkedIn")
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2zm1.4 8h3.2v10.5H4.4zm1.6-5.2a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm4 5.2v10.5h3.2V14c0-3 3.8-3.4 3.8 0v5.5h3.2V13c0-5-5-5.3-7-2.8V9z"
        />
      </svg>
    );
  const key = name
    .toLowerCase()
    .replaceAll(" ", "")
    .replaceAll("+", "plus")
    .replaceAll(".", "dot")
    .replaceAll("-", "")
    .replace("html", "html5");
  const path = paths[key as keyof typeof paths];
  return typeof path === "string" ? (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  ) : null;
}
export function Resume({
  href,
  short = false,
}: {
  href: string;
  short?: boolean;
}) {
  return href ? (
    <a className="btn outlineBtn" href={href} download>
      {short ? "Resume" : "Download Resume"}
      <Download size={17} />
    </a>
  ) : null;
}
export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mask">
      <h2 className="revealTitle">
        {children}
        <i>.</i>
      </h2>
    </div>
  );
}
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={"revealContent " + className}>{children}</div>;
}
export function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null),
    visible = useInView(ref, { once: true }),
    reduced = useReducedMotion();
  const [n, set] = useState(+value);
  useEffect(() => {
    if (!visible || reduced) return;
    const start = performance.now();
    let id: number;
    function tick(t: number) {
      const x = Math.min(1, Math.max(0, (t - start) / 1150));
      set(Math.round(+value * (1 - (1 - x) ** 3)));
      if (x < 1) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [visible, value, reduced]);
  return <span ref={ref}>{n.toLocaleString("en-US")}</span>;
}
export function Switch({
  items,
  current,
  choose,
}: {
  items: string[];
  current: string;
  choose: (s: string) => void;
}) {
  return (
    <div className="switch">
      {items.map((x) => (
        <button key={x} onClick={() => choose(x)} aria-pressed={x === current}>
          {x}
        </button>
      ))}
    </div>
  );
}
const hints: Record<string, string> = {
  "R Shiny": "I used Shiny to flag invalid clinical submission dates.",
  "Power BI": "I compared workload and revenue by client at NextGear.",
  Python: "I used Python to standardize play data across two football leagues.",
  ANOVA: "I compared sprint times across ten player positions.",
  Streamlit: "I used Streamlit for interactive ER wait predictions.",
  "Google Sheets": "I automated event registration for FBLA.",
};
function Skill({ item }: { item: string }) {
  const [show, toggle] = useState(false);
  return (
    <button
      type="button"
      className="skillHint"
      aria-expanded={show}
      onClick={() => toggle(!show)}
      onBlur={() => toggle(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <Brand name={item} />
      {item}
      <span aria-hidden>ⓘ</span>
      {show && <span role="tooltip">{hints[item]}</span>}
    </button>
  );
}
export function Tags({
  items,
  icons = false,
}: {
  items: string[];
  icons?: boolean;
}) {
  return (
    <ul className="tags">
      {items.map((item, i) => (
        <li key={i} style={{ animationDelay: i * 26 + "ms" }}>
          {icons && Object.hasOwn(hints, item) ? (
            <Skill item={item} />
          ) : (
            <>
              {icons && <Brand name={item} />}
              {item}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
