import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Toggle, SportArt, HeroTrace, useMode } from "./SportMode";
import Image from "next/image";
import { Download, ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { Content } from "@/lib/schema";
import { Brand, Resume } from "./Shared";
const links = [
  "About",
  "Projects",
  "Experience",
  "Education",
  "Skills",
  "Beyond",
  "Opportunities",
  "Contact",
];
export function Navbar({ resume, name }: { resume: string; name: string }) {
  const [active, activate] = useState(""),
    [open, toggle] = useState(false),
    [scroll, setScroll] = useState(false);
  const { scrollYProgress } = useScroll();
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function update() {
      const current = links.filter(
        (l) =>
          (document.getElementById(l.toLowerCase())?.getBoundingClientRect()
            .top ?? Infinity) <
          innerHeight * 0.36,
      );
      activate(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 4
          ? "Contact"
          : current.at(-1) || "",
      );
      setScroll(scrollY > 12);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        toggle(false);
        trigger.current?.focus();
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", key);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", update);
    };
  }, [open]);
  return (
    <header
      className={
        "navbar " + (scroll || open ? "scrolled " : "") + (open ? "open" : "")
      }
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap flex items-center justify-between">
        <a
          className="mark"
          href="#home"
          aria-label={name + ". Home"}
          onClick={() => toggle(false)}
        >
          <span className="stripes" aria-hidden>
            <b />
            <b />
            <b />
          </span>
          {name}
          <i>.</i>
        </a>
        <button
          className="menu"
          ref={trigger}
          onClick={() => toggle(!open)}
          aria-expanded={open}
          aria-controls="navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span />
          <span />
        </button>
        <nav id="navigation">
          {links.map((l) => (
            <a
              key={l}
              href={"#" + l.toLowerCase()}
              onClick={() => toggle(false)}
              aria-current={active === l ? "location" : undefined}
            >
              {l}
              {active === l && <motion.span layoutId="nav" />}
            </a>
          ))}
          {resume && (
            <a
              className="menuResume"
              href={resume}
              download
              onClick={() => toggle(false)}
            >
              Download Resume <Download size={16} />
            </a>
          )}
        </nav>
        <Toggle />
        <Resume href={resume} short />
      </div>
      <div className="sectorLine" aria-hidden>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <span />
        <span />
      </div>
    </header>
  );
}
export function Hero({ p, resume }: { p: Content["profile"]; resume: string }) {
  const mode = useMode();
  const [role, setRole] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setRole((i) => (i + 1) % p.roles.length),
      4000,
    );
    return () => clearInterval(id);
  }, [reduce, p.roles.length]);
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="available">
            <span />
            {p.availability}
          </div>
          <h1>
            <span className="greet">Hi, I’m </span>
            <span className="name">
              {p.name}
              <i>.</i>
            </span>
          </h1>
          <div className="role">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={role}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.34, ease: [0.3, 0.05, 0.25, 1] }}
              >
                {p.roles[role]}
              </motion.div>
            </AnimatePresence>
          </div>
          <p>{p.intro}</p>
          <div className="actions">
            <a href="#projects" className="btn primary">
              Explore My Work <ArrowDown size={18} />
            </a>
            <Resume href={resume} />
            <a className="textlink contactLink" href="#contact">
              Contact Me <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="social">
            <div className="icons">
              <a href={p.github} aria-label="GitHub">
                <Brand name="GitHub" />
              </a>
              <a href={p.linkedin} aria-label="LinkedIn">
                <Brand name="LinkedIn" />
              </a>
              <a href={"mailto:" + p.email} aria-label="Email">
                <Mail size={23} />
              </a>
            </div>
            <div className="places">
              <MapPin size={16} />
              {p.locations.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </div>
          </div>
        </div>
        <figure className="headshot">
          <SportArt mode={mode} />
          <Image
            src="/aman-patel.png"
            alt={"Portrait of " + p.name}
            width={1254}
            height={1254}
            sizes="(max-width:760px) 180px, (max-width:1440px) 38vw, 550px"
            preload
          />
          <span className="frameDetail" aria-hidden>
            <b />
            <b />
            <b />
          </span>
        </figure>
        <HeroTrace mode={mode} />
        <a href="#about" className="scroll">
          <ArrowDown size={17} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}
