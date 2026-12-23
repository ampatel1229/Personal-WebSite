import { useState } from "react";
import Image from "next/image";
import { races, game, er } from "@/data/samples.json";
import type { Project } from "@/lib/schema";
import { Switch } from "./Shared";

type Series = { name: string; values: number[] };
const colors = ["#75a7ff", "#ff8273"];
const codes = ["MAE", "RMSE", "R²"];
const explanations = [
  "Average absolute error in minutes",
  "Root mean squared error in minutes",
  "Share of variation explained",
];
const pct = (v: number) => v.toFixed(1) + "%";

function TraceChart({
  lines,
  low,
  high,
  labels,
  value,
  set,
  tip,
  description,
}: {
  lines: Series[];
  low: number;
  high: number;
  labels: string[];
  value: number;
  set: (v: number) => void;
  tip: string;
  description: string;
}) {
  const max = lines[0].values.length - 1;
  const X = (i: number) => Math.round((460 * i) / max);
  const Y = (v: number) => Math.round(130 - ((v - low) * 130) / (high - low));
  return (
    <div className="traceBox">
      <div className="traceLabels">
        <span>{high}</span>
        <span>{(low + high) / 2}</span>
        <span>{low}</span>
      </div>
      <div className="traceGraph">
        <svg aria-hidden viewBox="0 0 460 130" preserveAspectRatio="none">
          <path
            stroke="#ffffff26"
            strokeDasharray="4 4"
            d="M0 0H460M0 65H460M0 130H460"
          />
          {lines.map((s, j) => (
            <polyline
              className="trace"
              pathLength="1"
              key={s.name}
              points={s.values.map((n, i) => X(i) + "," + Y(n)).join(" ")}
              fill="none"
              stroke={colors[j]}
              strokeWidth="2.25"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <line
            x1={X(value)}
            x2={X(value)}
            y1="0"
            y2="130"
            stroke="#ffffff90"
          />
          {lines.map((s, j) => (
            <circle
              key={j}
              cx={X(value)}
              cy={Y(s.values[value])}
              r="4.3"
              stroke="#0c1321"
              strokeWidth="1.5"
              fill={colors[j]}
            />
          ))}
        </svg>
        <input
          type="range"
          min={0}
          max={max}
          step={1}
          value={value}
          onChange={(e) => set(+e.target.value)}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" && !e.buttons) {
              const r = e.currentTarget.getBoundingClientRect();
              set(
                Math.max(
                  0,
                  Math.min(
                    max,
                    Math.round((max * (e.clientX - r.left)) / r.width),
                  ),
                ),
              );
            }
          }}
          aria-label={description}
          aria-valuetext={tip}
        />
        <div className="xLabels">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
function Telemetry() {
  const [raceIndex, choose] = useState(0),
    [step, set] = useState(104);
  const race = races[raceIndex],
    drivers = race.drivers;
  const lines = drivers.map((d) => ({ name: d.code, values: d.speed }));
  const progress = ((100 * step) / 160).toFixed(1) + "%";
  const tip = drivers
    .map((d) => d.name + " " + d.speed[step] + " km/h")
    .join(", ");
  return (
    <div className="chartPanel">
      <div className="chartTop">
        <strong>Lap speed</strong>
        <Switch
          current={race.name}
          items={races.map((x) => x.name)}
          choose={(v) => choose(races.findIndex((x) => x.name === v))}
        />
      </div>
      <div className="chartValues">
        {drivers.map((d, i) => (
          <div key={d.code}>
            <span>
              <i style={{ background: colors[i] }} />
              {d.code} · Lap {d.lap}
            </span>
            <strong>
              {d.speed[step]} <small>km/h</small>
            </strong>
          </div>
        ))}
      </div>
      <TraceChart
        key={race.name}
        description="Compare speed by elapsed lap time"
        lines={lines}
        low={0}
        high={340}
        value={step}
        set={set}
        labels={["0%", "25%", "50%", "75%", "100%"]}
        tip={progress + " of lap time. " + tip}
      />
      <div className="chartFoot">
        <span>FastF1 · 2024</span>
        <span className="scrub">Drag to compare</span>
        <span>{progress} of lap time</span>
      </div>
    </div>
  );
}
function Football() {
  const [index, set] = useState(() =>
    game.findIndex((x) => x.q === 3 && x.nyg === 27),
  );
  const [display, change] = useState("Win probability");
  const score = display === "Score";
  const selected = game[index];
  const lines = [
    { name: "NYG", values: game.map((r) => (score ? r.nyg : r.wp)) },
    { name: "PHI", values: game.map((r) => (score ? r.phi : 100 - r.wp)) },
  ];
  const clock = "Q" + selected.q + " · " + selected.clock;
  const format = (v: number) => (score ? String(v) : pct(v));
  return (
    <div className="chartPanel">
      <div className="chartTop">
        <strong>PHI at NYG</strong>
        <Switch
          items={["Win probability", "Score"]}
          current={display}
          choose={change}
        />
      </div>
      <div className="chartValues">
        {lines.map((s, i) => (
          <div key={i}>
            <span>
              <i style={{ background: colors[i] }} />
              {s.name}
            </span>
            <strong>{format(s.values[index])}</strong>
          </div>
        ))}
      </div>
      <TraceChart
        key={display}
        description="Browse the game by play"
        lines={lines}
        low={0}
        high={score ? 40 : 100}
        labels={["Play 1", "Play 73", "Play 146"]}
        value={index}
        set={set}
        tip={
          clock +
          " " +
          lines.map((s) => s.name + " " + format(s.values[index])).join(", ")
        }
      />
      <div className="chartFoot">
        <a href="https://github.com/nflverse/nflverse-data/releases/tag/pbp">
          nflverse · 2025 W6
        </a>
        <span className="scrub">Drag to explore</span>
        <span>
          {clock} · {selected.nyg}–{selected.phi}
        </span>
      </div>
    </div>
  );
}
function ModelChart() {
  const [metric, choose] = useState("MAE");
  const index = codes.indexOf(metric),
    max = [15, 15, 1][index];
  return (
    <div className="chartPanel">
      <div className="chartTop">
        <strong>Model evaluation</strong>
        <Switch items={codes} current={metric} choose={choose} />
      </div>
      <div className="barCompare" key={metric}>
        <div>{explanations[index]}</div>
        {Object.entries(er).map(([name, values], i) => (
          <div key={name}>
            <div>
              {name}
              <b>{values[index].toFixed(index === 2 ? 4 : 2)}</b>
            </div>
            <div>
              <span
                style={{
                  background: i ? "#54d6d0" : colors[i],
                  width: (100 * values[index]) / max + "%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="chartFoot">
        <span>20% test split</span>
        <span>{index === 2 ? "Higher" : "Lower"} is better</span>
      </div>
    </div>
  );
}
export function ProjectChart({ type }: { type: Project["visual"] }) {
  return (
    <div className={"preview dashboard " + type}>
      {type === "racing" ? (
        <Telemetry />
      ) : type === "football" ? (
        <Football />
      ) : (
        <ModelChart />
      )}
    </div>
  );
}
export function Evidence({ type }: { type: Project["visual"] }) {
  const images =
    type === "football"
      ? [
          [
            "intelinfl",
            "InteliNFL game analysis for Philadelphia at New York, Week 6 of 2025",
          ],
          [
            "play-calling",
            "Play-calling tendencies and pass rates by down for the Giants",
          ],
        ]
      : type === "er"
        ? [
            [
              "importance",
              "Random forest feature importance from the original project",
            ],
          ]
        : [];
  if (!images.length) return null;
  return (
    <div className="evidence">
      <h3>
        {type === "football" ? "Dashboard screenshots" : "Original model plot"}
      </h3>
      {images.map(([id, caption]) => (
        <figure key={id}>
          <a href={"/projects/" + id + ".png"} target="_blank" rel="noreferrer">
            <Image
              src={"/projects/" + id + ".png"}
              alt={caption}
              width={1100}
              height={750}
              sizes="(max-width: 720px) 86vw, 650px"
            />
          </a>
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
