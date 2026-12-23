"use client";
import { useEffect, useState, useRef } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  Phone,
  Plus,
  GraduationCap,
  CalendarDays,
} from "lucide-react";
import type { Content } from "@/lib/schema";
import {
  Heading,
  Reveal,
  Tags,
  Switch,
  Counter,
  Resume,
  Brand,
} from "./Shared";
import { Hero, Navbar } from "./Introduction";
import Projects from "./Projects";
import Beyond from "./Beyond";
import { useMode } from "./SportMode";
function About({
  data,
  education,
}: {
  data: Content["about"];
  education: Content["education"];
}) {
  return (
    <section id="about" className="blockSection">
      <div className="wrap">
        <Heading>About Me</Heading>
        <Reveal className="aboutGrid">
          <div>
            <h3>{data.headline}</h3>
            <dl className="bio">
              {[
                ["University", education.university],
                ["Focus", education.concentration],
                ["Graduation", education.graduation],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            {data.paragraphs.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>
        </Reveal>
        <div className="stats">
          {data.statistics.map(({ value, suffix, label }, i) => (
            <div key={i}>
              <strong>
                <Counter value={value} />
                <i>{suffix}</i>
              </strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Education({ data: e }: { data: Content["education"] }) {
  return (
    <section id="education" className="blockSection">
      <div className="wrap">
        <Heading>Education</Heading>
        <Reveal className="school">
          <div className="campus">
            <GraduationCap size={44} strokeWidth={1.4} />
            <h3>{e.university}</h3>
            <div className="flex gap-2 items-center">
              <MapPin size={16} />
              {e.location}
            </div>
            <p>{e.degree}</p>
            <span>Concentration in {e.concentration}</span>
            <span>Minor in {e.minor}</span>
            <div className="flex gap-2 items-center mt-7">
              <CalendarDays size={17} />
              Expected graduation · {e.graduation}
            </div>
          </div>
          <div className="courses">
            {[e.coursework, e.organizations].map((list, i) => (
              <div key={i}>
                <h4>{i ? "Campus involvement" : "Relevant coursework"}</h4>
                <ul>
                  {list.map((x, k) => (
                    <li key={k}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="additional">
              <h4>Additional education</h4>
              {e.additional}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
function Experience({ data }: { data: Content }) {
  const items = ["Professional & Research", "Leadership"];
  const [tab, select] = useState(items[0]);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !ref.current) return;
    let active = true,
      cleanup = () => {};
    // Register before scrolling on desktop. Mobile uses a native scroll timeline.
    if (matchMedia("(max-width: 760px)").matches) return;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (!active || !ref.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            ".thread",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                id: "experience",
                trigger: ref.current,
                start: "top 70%",
                end: "bottom 58%",
                scrub: 0.2,
              },
            },
          );
        }, ref);
        const ro = new ResizeObserver(() => {
          const trigger = ScrollTrigger.getById("experience");
          trigger?.refresh();
        });
        ro.observe(ref.current);
        cleanup = () => {
          ro.disconnect();
          ctx.revert();
        };
      },
    );
    return () => {
      active = false;
      cleanup();
    };
  }, [tab, reduced]);
  return (
    <section id="experience" className="blockSection">
      <div className="wrap">
        <Heading>Experience</Heading>
        <Switch items={items} current={tab} choose={select} />
        <div ref={ref} className="timeline">
          <div className="thread" />
          <div key={tab} data-tab-panel="">
            {(tab === items[0] ? data.professional : data.leadership).map(
              (job, i) => (
                <article key={i}>
                  <span aria-hidden className="checkpoint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="mono">{job.dates}</div>
                    <h3>{job.organization}</h3>
                  </div>
                  <div>
                    <h4>{job.title}</h4>
                    {job.context && (
                      <div className="partner">{job.context}</div>
                    )}
                    <p>{job.summary}</p>
                    <details>
                      <summary className="textlink">
                        <span className="closed">More details</span>
                        <span className="expanded">Less detail</span>
                        <ChevronDown size={16} />
                      </summary>
                      {job.details.map((s, i) => (
                        <p key={i}>{s}</p>
                      ))}
                      <Tags items={job.technologies.slice(4)} />
                    </details>
                    <Tags items={job.technologies.slice(0, 4)} />
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function Skills({ data }: { data: Content["skills"] }) {
  const { automation } = data;
  const items = ["Technical Skills", "Nontechnical Skills"];
  const [tab, choose] = useState(items[0]),
    [index, setIndex] = useState(0);
  const groups = tab === items[0] ? data.technical : data.nontechnical;
  const current = groups[index];
  return (
    <section id="skills" className="blockSection">
      <div className="wrap">
        <Heading>Skills</Heading>
        <Switch
          items={items}
          current={tab}
          choose={(x) => {
            choose(x);
            setIndex(0);
          }}
        />
        <div className="skills">
          <select
            className="groupPicker"
            aria-label="Skill group"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {groups.map((g, i) => (
              <option key={i} value={i}>
                {g.group}
              </option>
            ))}
          </select>
          <div className="skillChoices" role="group" aria-label="Skill group">
            {groups.map((g, i) => (
              <button
                key={i}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {g.group}
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
          <div key={tab + index} data-tab-panel="" className="skillDisplay">
            <h3>{current.group}</h3>
            <Tags items={current.items} icons />
            {"example" in current && <p>{String(current.example)}</p>}
            <div className="languages">
              <h4>Languages</h4>
              <div>{data.languages.join(" · ")}</div>
            </div>
          </div>
        </div>
        <section className="automation" aria-labelledby="automation-heading">
          <div className="automationHeader">
            <h3 id="automation-heading">{automation.headline}</h3>
            <Tags items={automation.tools} />
          </div>
          <ul className="automationExamples">
            {automation.examples.map(({ title, description }, i) => (
              <li key={i}>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
function Opportunities({ data: o }: { data: Content["opportunities"] }) {
  const [current, set] = useState(0);
  return (
    <section id="opportunities" className="blockSection">
      <div className="wrap">
        <Heading>What I’m Looking For</Heading>
        <Reveal className="looking">
          <div>
            <h3>{o.headline}</h3>
            <p>{o.text}</p>
            <ul>
              {o.availability.map((x, i) => (
                <li key={i}>
                  <Check size={17} />
                  {x}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn primary">
              Let’s Connect <ArrowUpRight size={18} />
            </a>
          </div>
          <div>
            {o.interests.map((s, i) => (
              <div className="interest" key={i}>
                <button
                  aria-expanded={current === i}
                  aria-controls={"panel" + i}
                  onClick={() => set(current === i ? -1 : i)}
                >
                  <svg
                    aria-hidden="true"
                    className="routeIcon"
                    viewBox="0 0 36 32"
                  >
                    <circle
                      cx="5"
                      cy="25"
                      r="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d={
                        [
                          "M5 21V6H30",
                          "M8 22L24 6H30",
                          "M8 23H17V6H30",
                          "M5 21V13L18 6H30",
                          "M8 22L14 14L23 14L23 6H30",
                          "M5 21Q6 6 30 6",
                          "M8 23L25 23L15 6H30",
                        ][i % 7] + "M25 1L31 6L25 11"
                      }
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="2"
                    />
                  </svg>
                  {s.area}
                  <Plus size={20} />
                </button>
                <div id={"panel" + i} aria-hidden={current !== i}>
                  <p>{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
function Contact({ p, resume }: { p: Content["profile"]; resume: string }) {
  const [message, say] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(p.email);
      say("Email copied");
    } catch {
      say("Select the email address to copy it manually.");
    }
    setTimeout(() => say(""), 3200);
  }
  const number = p.phone.replace(/\D/g, "");
  return (
    <>
      <section id="contact" className="blockSection">
        <div className="wrap">
          <Reveal>
            <div className="mono">Contact Me</div>
            <h2>{p.contactHeading}</h2>
            <p>{p.contactText}</p>
            <div className="actions">
              <a href={"mailto:" + p.email} className="btn primary">
                <Mail size={18} />
                Send Email
              </a>
              <Resume href={resume} />
            </div>
            <div className="contactGrid">
              <div className="contactIdentity">
                <strong>{p.name}</strong>
                <div className="contactEmail">
                  <button
                    onClick={copy}
                    aria-label={"Copy Email Address " + p.email}
                  >
                    {p.email}{" "}
                    {message === "Email copied" ? <Check /> : <Copy />}
                  </button>
                  <span role="status">{message}</span>
                </div>
                {p.locations.map((location, index) => (
                  <div key={index}>{location}</div>
                ))}
              </div>
              <div>
                <a href={p.linkedin}>
                  <Brand name="LinkedIn" />
                  Connect on LinkedIn <ArrowUpRight />
                </a>
                <a href={p.github}>
                  <Brand name="GitHub" />
                  Explore GitHub <ArrowUpRight />
                </a>
                <a href={"tel:+" + (number.length === 10 ? "1" : "") + number}>
                  <Phone size={17} />
                  {p.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <footer>
        <div className="wrap flex justify-between items-center gap-4">
          <small>
            © {new Date().getFullYear()} {p.name}
          </small>
          <a className="textlink" href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </footer>
    </>
  );
}
export default function Portfolio({
  data,
  resume,
}: {
  data: Content;
  resume: string;
}) {
  const mode = useMode();
  useEffect(() => {
    if (
      !matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)")
        .matches
    )
      return;
    const buttons = document.querySelectorAll<HTMLElement>(".primary");
    const abort = new AbortController();
    buttons.forEach((btn) => {
      btn.addEventListener(
        "pointermove",
        (e) => {
          const r = btn.getBoundingClientRect();
          btn.style.translate =
            (e.clientX - r.left - r.width / 2) * 0.046 +
            "px " +
            (e.clientY - r.top - r.height / 2) * 0.11 +
            "px";
        },
        { signal: abort.signal },
      );
      btn.addEventListener("pointerleave", () => (btn.style.translate = ""), {
        signal: abort.signal,
      });
    });
    return () => abort.abort();
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio" data-mode={mode}>
        <Navbar resume={resume} name={data.profile.name} />
        <main id="main">
          <Hero p={data.profile} resume={resume} />
          <About data={data.about} education={data.education} />
          <Projects data={data} />
          <Experience data={data} />
          <Education data={data.education} />
          <Skills data={data.skills} />
          <Beyond info={data.sports} />
          <Opportunities data={data.opportunities} />
        </main>
        <Contact p={data.profile} resume={resume} />
      </div>
    </MotionConfig>
  );
}
