import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { FootballHelmet } from "lucide-react";
import { game, races } from "@/data/samples.json";

export type Mode = "f1" | "nfl";
const event = "portfolio-mode";
let memory: Mode | undefined;
function read(): Mode {
  if (memory) return memory;
  try {
    return localStorage.getItem(event) === "nfl" ? "nfl" : "f1";
  } catch {
    return "f1";
  }
}
function subscribe(notify: () => void) {
  const storage = (e: StorageEvent) => {
    if (e.key === event) {
      memory = undefined;
      notify();
    }
  };
  window.addEventListener("storage", storage);
  window.addEventListener(event, notify);
  return () => {
    window.removeEventListener("storage", storage);
    window.removeEventListener(event, notify);
  };
}
export function useMode() {
  return useSyncExternalStore(subscribe, read, () => "f1" as const);
}
function setMode(mode: Mode) {
  memory = mode;
  try {
    localStorage.setItem(event, mode);
  } catch {}
  window.dispatchEvent(new Event(event));
}
export function Flag() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 20 20">
      <g fill="currentColor" transform="skewX(-8)">
        <path d="M4 2h1.6v16H4zM6 2h3v3H6zm6 0h3v3h-3zM9 5h3v3H9zm6 0h3v3h-3zM6 8h3v3H6zm6 0h3v3h-3z" />
        <path d="M5 2h13v9H5z" fill="none" stroke="currentColor" />
      </g>
    </svg>
  );
}
export function Toggle() {
  const mode = useMode();
  return (
    <div className="modes" role="group" aria-label="Portfolio theme">
      {(["f1", "nfl"] as const).map((m) => (
        <button
          aria-label={m.toUpperCase() + " mode"}
          title={m === "f1" ? "Formula 1 mode" : "NFL mode"}
          aria-pressed={mode === m}
          key={m}
          onClick={() => setMode(m)}
        >
          {m === mode && (
            <motion.span
              layoutId="sport-mode"
              aria-hidden
              transition={{ type: "spring", duration: 0.38, bounce: 0.12 }}
            />
          )}
          {m === "f1" ? <Flag /> : <FootballHelmet aria-hidden size={17} />}
          {m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
export const leclerc = races[0].drivers[1];
export function SportArt({ mode }: { mode: Mode }) {
  return (
    <div className="sportArt" key={mode} aria-hidden>
      {mode === "f1" ? (
        <svg viewBox="0 0 240 240" className="trackArt">
          <g transform="translate(120 120) rotate(32) scale(1.31) translate(-200 -100)">
            <polyline
              points={leclerc.points.join(" ")}
              fill="none"
              stroke="#3662aa"
              opacity=".25"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <polyline
              points={leclerc.points.join(" ")}
              fill="none"
              stroke="#80aaf6"
              opacity=".74"
              strokeWidth=".95"
              strokeLinejoin="round"
            />
            <polyline
              className="racer"
              points={leclerc.points.join(" ")}
              pathLength="100"
              fill="none"
              stroke="#ff665e"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      ) : (
        <svg className="routesArt" viewBox="0 0 380 350">
          <g fill="none" stroke="currentColor" strokeWidth="1.7">
            <path
              strokeDasharray="6 5"
              d="M27 307V191L103 110 M32 137L32 48L149 48 M284 315L351 241V100 M188 303L239 323L340 323"
            />
            <path d="M18 156L38 136M38 156L18 136 M338 76L358 56M338 56L358 76 M183 61L203 41M183 41L203 61 M21 41L32 30L43 41 M341 109L351 97L361 109 M331 314L342 323L331 332" />
            {[27, 76, 129, 182, 235, 284].map((x, i) => (
              <circle key={x} cx={x} cy={i === 0 ? 307 : 315} r="8" />
            ))}
          </g>
        </svg>
      )}
    </div>
  );
}
export function HeroTrace({ mode }: { mode: Mode }) {
  const f1 = mode === "f1";
  const values = f1 ? leclerc.speed : game.map((play) => play.wp);
  const max = f1 ? 340 : 100;
  const points = values
    .map((v, i) => [
      Math.round((i / (values.length - 1)) * 640),
      Math.round((1 - v / max) * 42 + 3),
    ])
    .join(" ");
  return (
    <a href="#beyond" className="heroTrace">
      <span>
        {f1 ? "Bahrain ’24" : "NYG vs PHI"}
        <b>{f1 ? "LEC · Lap 36" : "Week 06 · ’25"}</b>
      </span>
      <svg
        viewBox="0 0 640 48"
        preserveAspectRatio="none"
        aria-hidden
        key={mode}
      >
        <path
          d="M0 16H640 M0 32H640"
          stroke="#87a6cf30"
          strokeDasharray="3 5"
        />
        <polyline
          points={points}
          fill="none"
          stroke="#5b8cff"
          strokeWidth="1.6"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <polyline
          points={points}
          fill="none"
          stroke="var(--signal)"
          strokeWidth="2.3"
          pathLength="100"
          className="racer"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span>
        {f1 ? "Speed" : "Win probability"}
        <b>{f1 ? "KM/H" : "Giants · %"}</b>
        <span className="sr-only">Explore Beyond the Data</span>
      </span>
    </a>
  );
}
