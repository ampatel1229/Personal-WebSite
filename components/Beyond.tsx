import { useEffect, useState, useId } from "react";
import { Play, Pause, FootballHelmet, RotateCcw } from "lucide-react";
import { races, game } from "@/data/samples.json";
import type { Content } from "@/lib/schema";
import { Heading, Switch } from "./Shared";
import { Flag, useMode } from "./SportMode";
type Sports = Content["sports"];
const time = (seconds: number) =>
  Math.floor(seconds / 60) + ":" + (seconds % 60).toFixed(3).padStart(6, "0");
function Circuit({ info }: { info: Sports }) {
  const [raceIndex, setRace] = useState(0);
  const [driverIndex, setDriver] = useState(1);
  const [step, seek] = useState(0);
  const [playing, run] = useState(false);
  const race = races[raceIndex],
    d = race.drivers[driverIndex];
  const limit = d.points.length - 1;
  useEffect(() => {
    if (!playing || step >= limit) return;
    const id = setTimeout(() => seek(step + 1), 65);
    return () => clearTimeout(id);
  }, [playing, step, limit]);
  const running = playing && step < limit;
  const current = (step / limit) * d.time;
  const sector =
    current < d.sectors[0] ? 1 : current < d.sectors[0] + d.sectors[1] ? 2 : 3;
  function reset() {
    seek(0);
    run(false);
  }
  return (
    <article className="fanCard circuit">
      <div className="fanHeader">
        <Flag />
        Formula 1
      </div>
      <h3>
        {[info.constructorName, info.driver].filter(Boolean).join(" · ") ||
          "Lap analysis"}
      </h3>
      <p>{info.racingStory}</p>
      <div className="fanControls">
        <Switch
          items={races.map((r) => r.name)}
          current={race.name}
          choose={(n) => {
            reset();
            setRace(races.findIndex((r) => r.name === n));
          }}
        />
        <Switch
          items={race.drivers.map((r) => r.code)}
          current={d.code}
          choose={(n) => {
            reset();
            setDriver(race.drivers.findIndex((r) => r.code === n));
          }}
        />
      </div>
      <div className="mapBox">
        <svg
          viewBox="0 0 400 200"
          role="img"
          aria-label={
            race.name +
            " 2024 circuit and " +
            d.name +
            "’s position on lap " +
            d.lap
          }
        >
          <g transform="rotate(-90 200 100)">
            <polyline
              points={d.points.join(" ")}
              stroke="#344865"
              fill="none"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <polyline
              points={d.points.join(" ")}
              stroke="#91a8cb"
              fill="none"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <polyline
              points={d.points.slice(0, step + 1).join(" ")}
              stroke="#ff6c60"
              fill="none"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <circle
              cx={d.points[step][0]}
              cy={d.points[step][1]}
              r={5}
              fill="white"
              stroke="#ff7061"
              strokeWidth="2"
            />
          </g>
        </svg>
        <span className="mapDriver">
          {d.name}
          <small>
            Lap {d.lap} · {time(d.time)}
          </small>
        </span>
        <span className="mapSpeed">
          {d.speed[step]} km/h<small>Sector {sector}</small>
        </span>
      </div>
      <div className="replay">
        <button
          onClick={() => {
            if (step === limit) seek(0);
            run(!running);
          }}
          aria-label={running ? "Pause lap" : "Play lap"}
        >
          {running ? <Pause /> : <Play />}
        </button>
        <input
          type="range"
          min="0"
          max={limit}
          value={step}
          onChange={(e) => {
            run(false);
            seek(Number(e.target.value));
          }}
          aria-label="Lap replay"
          aria-valuetext={
            time(current) + ", " + d.speed[step] + " kilometers per hour"
          }
        />
        <output>{time(current)}</output>
      </div>
      <h4>
        Tire strategy <small>2024 · {race.name}</small>
      </h4>
      {race.drivers.map((r) => (
        <div className="strategy" key={r.code}>
          <b>{r.code}</b>
          {r.compounds.map((c, i) => {
            const start = i ? r.stops[i - 1] : 0,
              length = (r.stops[i] ?? race.laps) - start;
            return (
              <span
                key={i}
                data-compound={c}
                style={{ flex: length }}
                title={c + " · laps " + (start + 1) + "–" + (start + length)}
              >
                {c.slice(0, 1)} {length}
              </span>
            );
          })}
        </div>
      ))}
      <small className="sourceNote">
        Laps per stint · S soft, M medium, H hard · FastF1
      </small>
    </article>
  );
}
const plays = [
  {
    name: "Slant",
    path: "M45 146L45 112L154 41",
    note: "A short inside cut gives the quarterback a quick option against outside leverage.",
  },
  {
    name: "Out",
    path: "M95 146L95 67L26 67",
    note: "A sharp break toward the sideline creates a passing window away from the middle.",
  },
  {
    name: "Post",
    path: "M45 146L45 89L166 16",
    note: "A deeper inside break attacks the space between the safeties and takes longer to develop.",
  },
];
function Playbook({ info }: { info: Sports }) {
  const [play, setPlay] = useState(0),
    [iteration, redraw] = useState(0),
    [tab, select] = useState("Game");
  const marker = useId().replaceAll(":", "");
  return (
    <article className="fanCard footballLab">
      <div className="fanHeader">
        <FootballHelmet size={18} /> NFL
      </div>
      <h3>{info.footballTeam}</h3>
      <p>{info.footballStory}</p>
      <div className="fanControls">
        <Switch
          items={plays.map((x) => x.name)}
          current={plays[play].name}
          choose={(n) => setPlay(plays.findIndex((x) => x.name === n))}
        />
        <button
          className="redraw"
          aria-label="Replay route"
          onClick={() => redraw((n) => n + 1)}
        >
          <RotateCcw size={16} />
          Replay
        </button>
      </div>
      <div className="mapBox fieldBox">
        <svg
          viewBox="0 0 400 200"
          role="img"
          aria-label={"Illustrative " + plays[play].name + " passing route"}
        >
          <defs>
            <marker
              id={marker}
              markerWidth="6"
              markerHeight="6"
              refX="4"
              refY="3"
              orient="auto"
            >
              <path d="M0 0 L5 3 L0 6" fill="none" stroke="#62deda" />
            </marker>
          </defs>
          {[0, 1, 2, 3, 4].map((i) => (
            <g
              key={i}
              transform={"translate(0," + (22 + i * 40) + ")"}
              stroke="#649ab55a"
            >
              <path d="M0 0H400" />
              <path
                strokeDasharray="1.5 6.5"
                strokeWidth="7"
                d="M120 0V40M280 0V40"
              />
              <text x={8} y={-4} fill="#aed8eb9a" fontSize="10">
                {[40, 50, 40, 30, 20][i]}
              </text>
            </g>
          ))}
          <path d="M0 134H400" stroke="#7d9ffb" strokeWidth="1.5" />
          <path
            d="M356 144V37L287 15M300 144V105L238 66"
            stroke="#8daffb"
            strokeWidth="2.5"
            fill="none"
            strokeDasharray="6 4"
          />
          <path
            className="playDraw"
            key={play + "-" + iteration}
            d={plays[play].path}
            pathLength="1"
            stroke="#62deda"
            strokeWidth="3"
            markerEnd={"url(#" + marker + ")"}
            fill="none"
          />
          {[
            [45, 146],
            [95, 146],
            [158, 146],
            [179, 146],
            [200, 146],
            [221, 146],
            [242, 146],
            [300, 146],
            [356, 146],
            [200, 170],
            [218, 182],
          ].map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="6"
              stroke="#98b9ff"
              strokeWidth="2"
              fill={i === (play === 1 ? 1 : 0) ? "#62deda" : "#10192d"}
            />
          ))}
          {[
            [33, 121],
            [78, 110],
            [152, 122],
            [185, 122],
            [216, 122],
            [246, 122],
            [300, 98],
            [347, 120],
            [215, 94],
            [105, 28],
            [267, 32],
          ].map(([x, y], i) => (
            <path
              key={i}
              transform={"translate(" + x + "," + y + ")"}
              d="M-4 -4L4 4M4 -4L-4 4"
              stroke="#ff9289"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>
      <p className="routeNote">
        <b>Example route</b> · {plays[play].note}
      </p>
      <Switch items={["Game", "Combine"]} current={tab} choose={select} />
      {tab === "Game" ? (
        <div className="footballFacts">
          <strong>NYG 34 · PHI 17</strong>
          <span>2025 · Week 6</span>
          <div className="quarters">
            {[1, 2, 3, 4].map((q) => (
              <span key={q}>
                Q{q} <b>{game.findLast((p) => p.q === q)?.wp}%</b>
              </span>
            ))}
          </div>
          <small className="sourceNote">
            Giants win probability after each quarter’s last sampled play ·
            nflverse
          </small>
        </div>
      ) : (
        <div className="footballFacts">
          <strong>531 athletes · 10 positions</strong>
          <span>2021–22</span>
          <p>
            My Tukey comparisons found significant differences in 40-yard dash
            times for 32 of 45 position pairs.
          </p>
        </div>
      )}
    </article>
  );
}
export default function Beyond({ info }: { info: Sports }) {
  const mode = useMode();
  return (
    <section id="beyond" className="blockSection">
      <div className="wrap">
        <Heading>Beyond the Data</Heading>
        <div className="fanGrid">
          {mode === "f1" ? (
            <>
              <Circuit key="f" info={info} />
              <Playbook key="n" info={info} />
            </>
          ) : (
            <>
              <Playbook key="n" info={info} />
              <Circuit key="f" info={info} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
