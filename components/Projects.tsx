import { useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  LockKeyhole,
  X,
} from "lucide-react";
import type { Content, Project } from "@/lib/schema";
import { featuredCount } from "@/lib/projectConfig";
import { Heading, Tags, Switch, Brand } from "./Shared";
import { Evidence } from "./ProjectCharts";
import { useMode } from "./SportMode";
import Preview from "./Preview";
function Code({ project: p, github }: { project: Project; github: string }) {
  if (p.source === "confidential")
    return (
      <span className="privateSource">
        <LockKeyhole size={14} aria-hidden />
        Source confidential
      </span>
    );
  return (
    <a className="textlink" href={p.source || github}>
      <Brand name="GitHub" />
      {p.source ? "View Source Code" : "View My GitHub"}
      <ArrowUpRight size={15} />
    </a>
  );
}
function Study({
  project: p,
  github,
  close,
}: {
  project: Project;
  github: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      el.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="study"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="study">
        <button
          autoFocus
          className="close"
          onClick={close}
          aria-label="Close project"
        >
          <X />
        </button>
        <div className="mono">{p.categories.slice(0, 2).join(" / ")}</div>
        <h2 id="study">{p.name}</h2>
        <div style={{ viewTransitionName: "chart" }}>
          <Preview type={p.visual} />
        </div>
        {[
          ["Overview", p.overview],
          ["Problem", p.problem],
          ["Approach", p.approach],
          ["Technical implementation", p.implementation],
          ["Results", p.results],
        ].map(([key, text]) => (
          <div key={key}>
            <h3>{key}</h3>
            <p>{text}</p>
          </div>
        ))}
        <Evidence type={p.visual} />
        <h3>Technologies</h3>
        <Tags items={p.technologies} />
        <h3>{p.source ? "Source code" : "GitHub"}</h3>
        <Code project={p} github={github} />
      </div>
    </dialog>
  );
}
export default function Projects({ data }: { data: Content }) {
  const all = "All Projects";
  const mode = useMode();
  const ordered = [...data.projects];
  const featured = ordered.slice(0, featuredCount);
  const swap = featured.findIndex((p) => p.visual === "football");
  const racing = featured.findIndex((p) => p.visual === "racing");
  if (mode === "nfl" && swap > racing && racing >= 0)
    [ordered[racing], ordered[swap]] = [ordered[swap], ordered[racing]];
  const [filter, set] = useState(all),
    [selected, select] = useState<Project | null>(null);
  const reduced = useReducedMotion();
  const items = [
    all,
    ...new Set(
      data.projects
        .flatMap((p) => p.categories)
        .filter(
          (c) =>
            ![
              "Financial Analytics",
              "Healthcare Analytics",
              "Statistical Analysis",
            ].includes(c),
        ),
    ),
  ];
  const opener = useRef<HTMLButtonElement | null>(null);
  function show(p: Project | null) {
    const preview = opener.current
      ?.closest("article")
      ?.querySelector<HTMLElement>(".preview");
    function update() {
      if (preview) preview.style.viewTransitionName = p ? "" : "chart";
      flushSync(() => select(p));
      if (!p) opener.current?.focus({ preventScroll: true });
    }
    if (document.startViewTransition && !reduced) {
      if (preview && p) preview.style.viewTransitionName = "chart";
      document.startViewTransition(update).finished.finally(() => {
        if (preview) preview.style.viewTransitionName = "";
      });
    } else {
      update();
      if (preview) preview.style.viewTransitionName = "";
    }
  }
  return (
    <section className="blockSection" id="projects">
      <div className="wrap">
        <Heading>Featured Projects</Heading>
        <Switch items={items} current={filter} choose={set} />
        <div className="projectGrid">
          {ordered.map((p, i) =>
            filter === all || p.categories.includes(filter) ? (
              <motion.article
                layout="position"
                key={data.projects.indexOf(p)}
                className={
                  "project revealContent " +
                  (i < featuredCount ? "featured" : "")
                }
                initial={false}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              >
                <Preview type={p.visual} />
                <div className="projectInfo">
                  <div className="mono">
                    {p.categories.slice(0, 2).join(" / ")}
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.overview}</p>
                  <Tags items={p.technologies} />
                  <div className="projectActions">
                    <button
                      className="textlink"
                      onClick={(e) => {
                        opener.current = e.currentTarget;
                        show(p);
                      }}
                    >
                      View Details <ArrowRight size={17} />
                    </button>
                    <Code project={p} github={data.profile.github} />
                  </div>
                </div>
              </motion.article>
            ) : null,
          )}
        </div>
        {filter === all && (
          <details className="more">
            <summary>
              More Projects <ChevronDown />
            </summary>
            {data.moreProjects.map((p, i) => (
              <a href={p.source} key={i}>
                <strong>{p.name}</strong>
                <span>{p.description}</span>
                <ArrowUpRight />
              </a>
            ))}
          </details>
        )}
        {selected && (
          <Study
            project={selected}
            github={data.profile.github}
            close={() => show(null)}
          />
        )}
      </div>
    </section>
  );
}
