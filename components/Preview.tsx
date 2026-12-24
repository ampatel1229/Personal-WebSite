import { SecurifyPreview, OnboardingPreview } from "./ProjectDemos";
import { ProjectChart } from "./ProjectCharts";
import type { Project } from "@/lib/schema";
const blue = "#75a1ff",
  teal = "#55e3d5";
const headings = {
  er: "Emergency department",
  football: "Win probability",
  racing: "Race telemetry",
  combine: "40-yard dash by position",
  soccer: "Player evaluation",
  fraud: "Fraud detection",
  trend: "Performance over time",
};
function Line({ d, color = teal }: { d: string; color?: string }) {
  return (
    <path
      className="trace"
      pathLength="1"
      strokeWidth="3"
      fill="none"
      stroke={color}
      strokeLinejoin="round"
      strokeLinecap="round"
      d={d}
    />
  );
}
function Grid() {
  return (
    <path
      stroke="#ffffff1c"
      strokeDasharray="4 4"
      d="M32 94H488M32 134H488M32 174H488M32 214H488"
    />
  );
}
export default function Preview({ type }: { type: Project["visual"] }) {
  if (type === "securify") return <SecurifyPreview />;
  if (type === "msp") return <OnboardingPreview />;
  if (type === "racing" || type === "er" || type === "football")
    return <ProjectChart type={type} />;
  return (
    <div className={"preview " + type}>
      <svg
        viewBox="0 0 520 290"
        aria-label={
          "Illustrative preview of " + headings[type] + " with sample data"
        }
        role="img"
      >
        <text x="30" y="41" className="chartTitle">
          {headings[type]}
        </text>
        <text x="490" y="40" textAnchor="end" className="sample">
          ILLUSTRATION
        </text>
        <path d="M30 58H490" stroke="#ffffff24" />
        {type === "trend" ? (
          <>
            <Grid />
            <Line d="M32 190L80 164L111 173L180 120L215 145L256 98L300 112L342 84L388 111L446 101L484 79" />
          </>
        ) : type === "combine" ? (
          <>
            <Grid />
            {["WR", "RB", "TE", "LB", "OL"].map((s, i) => (
              <g
                key={s}
                transform={
                  "translate(" + (48 + i * 47) + " " + (181 - 17 * i) + ")"
                }
              >
                <path d="M0 -39V41M-8 -39H8M-8 41H8" stroke={teal} />
                <rect
                  x="-12"
                  y={-14 - i}
                  width="24"
                  height={28 + i * 2}
                  rx="3"
                  fill="#246475"
                  stroke={teal}
                />
                <path stroke="white" d="M-12 0H12" />
                <text x="-10" y={250 - (181 - 17 * i)}>
                  {s}
                </text>
              </g>
            ))}
            {Array.from({ length: 80 }, (_, i) => (
              <circle
                key={i}
                cx={294 + ((i * 13) % 187)}
                cy={194 - ((i * 13) % 187) * 0.47 + Math.sin(i * 27) * 28}
                r="3"
                fill={blue}
                opacity=".8"
              />
            ))}
            <Line d="M285 201L485 104" />
            <text x="310" y="250">
              Weight vs. time
            </text>
          </>
        ) : type === "soccer" ? (
          <>
            <g stroke="#69d6ad" fill="none">
              <rect x="30" y="84" width="275" height="172" fill="#123e38" />
              <path d="M167 84V256 M30 124H70V216H30M305 124H265V216H305" />
              <circle cx="167" cy="170" r="26" />
            </g>
            {Array.from({ length: 18 }, (_, i) => (
              <circle
                key={i}
                cx={50 + ((i * 89) % 234)}
                cy={106 + ((i * 57) % 140)}
                r="5"
                fill={i % 2 ? blue : "#f6f6f6"}
              />
            ))}
            <Line d="M115 185L158 132L218 146L265 100" />
            <text x="329" y="106" className="chartTitle">
              Midfielder
            </text>
            {["12:08  ·  Press", "24:19  ·  Recovery", "52:43  ·  Assist"].map(
              (s, i) => (
                <text key={i} x="329" y={152 + i * 39}>
                  {s}
                </text>
              ),
            )}
          </>
        ) : (
          <>
            <text x="30" y="93">
              Precision vs. recall
            </text>
            <path d="M32 114V241H271" stroke="#ffffff50" fill="none" />
            <Line d="M34 119L69 122L81 117L105 136L134 130L171 148L186 159L214 164L234 180L249 202L264 236" />
            <Line
              color={blue}
              d="M34 119L42 167L55 187L76 205L110 219L156 228L264 236"
            />
            <text x="313" y="93">
              Confusion matrix
            </text>
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={314 + (i % 2) * 83}
                y={114 + Math.floor(i / 2) * 67}
                width="78"
                height="62"
                fill={[teal, "#245573", "#254485", blue][i]}
                rx="4"
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
