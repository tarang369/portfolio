"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { portfolioContent as content } from "@/lib/portfolio-content";
import ContactForm from "./contact-form";
import { ArrowDownIcon, ArrowUpRightIcon } from "./icons";
import useFilm from "./use-film";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });
const { site, hero, navigation, connect, storyChapters, capabilityBeats, caseStudies, experienceItems, testimonials } = content;
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || connect.email;
const resume = process.env.NEXT_PUBLIC_RESUME_URL?.trim();
const number = (i) => String(i + 1).padStart(2, "0");

function Resume() {
  return (
    <a className="resume" href={resume || `mailto:${email}?subject=Resume%20Request`}
      target={resume ? "_blank" : undefined} rel="noreferrer">
      {resume ? hero.ctaSecondary.label : hero.ctaSecondary.fallback} <ArrowUpRightIcon />
    </a>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className={open ? "open" : ""}>
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <svg aria-hidden="true" viewBox="0 0 48 32" fill="currentColor">
          <path d="M5 1h29l-3 7H21l-9 23H3l9-23H2zM37 1h9l-9 23q-3 7-11 7H16l3-7h6q3 0 4-3z" />
        </svg>
        {site.name}
      </a>
      <button type="button" ref={toggle} className="menu" aria-expanded={open} aria-controls="nav"
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="nav" aria-label="Primary">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}{href === "#connect" && <ArrowUpRightIcon />}
          </a>
        ))}
      </nav>
      <div className="reading-progress" />
    </header>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <span>{site.location} &nbsp; / &nbsp; {time} IST</span>;
}

function Hero({ progress }) {
  const [ready, setReady] = useState(false);
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <div className="availability micro"><i /> {site.availability}</div>
        <h1 aria-label={site.role}>
          {hero.headline.map((line, i) => (
            <span className="line" key={line} aria-hidden="true">
              <span className="headline">{line}{i === hero.headline.length - 1 && <b>.</b>}</span>
            </span>
          ))}
        </h1>
        <p>{hero.support}</p>
        <div className="actions">
          <motion.a className="button" href={hero.ctaPrimary.href}
            whileHover={{ y: -4 }} whileTap={{ scale: .96 }}>
            {hero.ctaPrimary.label} <ArrowDownIcon />
          </motion.a>
          <Resume />
        </div>
      </div>
      <div className="art" aria-hidden="true">
        <div className="orbital">
          {!ready && <div className="fallback"><i /><i /><i /></div>}
          <HeroCanvas progress={progress} onReady={setReady} />
        </div>
        <span className="cross" /><span className="cross" />
        <span className="cross" /><span className="cross" />
      </div>
      <div className="hero-base micro">
        <a href="#identity"><span className="scroll-line" />Scroll to explore</a>
        <LocalTime />
      </div>
    </section>
  );
}

function Chapter({ id, children, count }) {
  const index = navigation.findIndex((item) => item.href === "#" + id);
  const label = navigation[index].label;
  return (
    <section className="chapter" id={id} aria-label={label} style={{ "--steps": count - 1 }}>
      <div className="stage">
        <div className="chapter-label micro">
          <span>{number(index)} / {label}</span>
          {id === "work" && <a className="skip-work" href="#projects">All projects <ArrowDownIcon /></a>}
          <div className="meter"><i /></div>
        </div>
        <div className="frames">{children}</div>
      </div>
    </section>
  );
}

function Identity() {
  return (
    <Chapter id="identity" count={storyChapters.length}>
      {storyChapters.map(({ eyebrow, headline, body }, i) => (
        <article className="frame statement" key={eyebrow}>
          <div className="contours" aria-hidden="true">
            {Array.from({ length: 24 }, (_, j) => (
              <i key={j} style={{ transform: `rotate(${j * (i + 1) * 3}deg) scale(${1 - j * .032})` }} />
            ))}
          </div>
          <div className="words">
            <div className="micro">{number(i)} &nbsp; {eyebrow}</div>
            <h2>{headline}</h2>
            <p>{body}</p>
          </div>
        </article>
      ))}
    </Chapter>
  );
}

function Expertise() {
  return (
    <Chapter id="capabilities" count={capabilityBeats.length}>
      {capabilityBeats.map(({ label, headline, body, tools }, i) => (
        <article key={label} className="frame ability">
          <div className="ribbon" aria-hidden="true">{label} / {label} / {label}</div>
          <div className="words">
            <div className="micro">{number(i)} &nbsp; {label}</div>
            <h2>{headline}</h2>
            <p>{body}</p>
            <div className="tools micro">{tools.join("  /  ")}</div>
          </div>
        </article>
      ))}
    </Chapter>
  );
}

function ProjectMedia({ study, full = false }) {
  if (study.poster) {
    return (
      <Image src={study.poster} alt={study.summary} width={1400} height={1100}
        sizes={full ? "(max-width: 800px) 90vw, 720px" : "(max-width: 800px) 88vw, 46vw"} />
    );
  }
  if (full) return null;

  return (
    <ol className="workflow" aria-label={study.summary}>
      {study.diagram.map((step, index) => (
        <li key={step}><span className="micro">{number(index)}</span>{step}</li>
      ))}
    </ol>
  );
}

function Work() {
  const [selected, setSelected] = useState(null);
  const reader = useRef(null);
  const openStory = (study) => {
    setSelected(study);
    reader.current.showModal();
    reader.current.scrollTop = 0;
  };

  return (
    <>
      <Chapter id="work" count={caseStudies.reduce((sum, study) => sum + study.beats.length, 0)}>
        {caseStudies.map((study, i) => (
          <article key={study.title} className="frame project">
            <div className="poster"><ProjectMedia study={study} /></div>
            <div className="words">
              <div className="micro">{number(i)} / {number(caseStudies.length - 1)} &nbsp; {study.category}</div>
              <h2>{study.title}</h2>
              <div className="beats">
                {study.beats.map(({ label, text }, j) => (
                  <div className="beat" key={label}>
                    <div className="micro">{number(j)} &nbsp; {label}</div>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
              <div className="tools micro">{study.stack.join(" / ")}</div>
              <button className="read-story" onClick={() => openStory(study)}
                aria-label={`Read ${study.title} case study`} aria-haspopup="dialog">
                Read case study <ArrowUpRightIcon />
              </button>
            </div>
          </article>
        ))}
      </Chapter>

      <section id="projects" aria-labelledby="index-title">
        <h2 id="index-title">Project index</h2>
        {[...caseStudies, ...content.archive].map((study, i) => (
          <button className="index-entry" key={study.title} onClick={() => openStory(study)} aria-haspopup="dialog">
            <span className="micro">{number(i)}</span>
            <span>{study.title}</span>
            <span className="micro">{study.category}</span>
            <ArrowUpRightIcon />
          </button>
        ))}
      </section>

      <dialog ref={reader} className="reader" aria-labelledby="case-title"
        data-lenis-prevent="" onClose={() => setSelected(null)}>
        <div className="reader-bar">
          <span className="micro">Case study</span>
          <form method="dialog"><button>Close &times;</button></form>
        </div>
        {selected && (
          <article>
            <div className="micro">{selected.category}</div>
            <h2 id="case-title">{selected.title}</h2>
            <div className="credit">{selected.credit}</div>
            <p className="lead">{selected.summary}</p>
            <ProjectMedia study={selected} full />
            {[...(selected.beats || []), ...selected.details].map(({ label, text }) => (
              <div key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            ))}
            <div className="tools micro">{selected.stack.join(" / ")}</div>
            {selected.url && (
              <a className="read-story" href={selected.url} target="_blank" rel="noreferrer">
                Visit {selected.title} <ArrowUpRightIcon />
              </a>
            )}
          </article>
        )}
      </dialog>
    </>
  );
}

function Proof() {
  return (
    <Chapter id="proof" count={experienceItems.length}>
      {experienceItems.map(({ period, company, role, summary, highlights }) => (
        <article className="frame proof" key={period}>
          <div className="words">
            <div className="period">{period}</div>
            <div className="micro">{role}</div>
            <h2>{company}</h2>
          </div>
          <div className="contributions">
            <p>{summary}</p>
            <ul>{highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>
      ))}
    </Chapter>
  );
}

function Recommendations() {
  const [current, setCurrent] = useState(0);
  const change = (delta) => setCurrent((index) => (index + delta + testimonials.length) % testimonials.length);

  return (
    <section className="recommendations" aria-label="Recommendations">
      <div className="chapter-label micro">
        <span>From colleagues</span>
        <div className="quote-controls">
          <button type="button" aria-label="Previous recommendation" onClick={() => change(-1)}>&larr;</button>
          {number(current)} / {number(testimonials.length - 1)}
          <button type="button" aria-label="Next recommendation" onClick={() => change(1)}>&rarr;</button>
        </div>
      </div>
      <div className="quotes" aria-live="polite" aria-atomic="true">
        {testimonials.map(({ quote, name, role }, i) => (
          <figure key={name} aria-hidden={i !== current}>
            <blockquote>&ldquo;{quote}&rdquo;</blockquote>
            <figcaption>{name} / {role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect">
      <div className="closing">
        <div className="availability micro"><i /> {site.availability}</div>
        <h2>{connect.title}</h2>
        <p>{connect.description}</p>
        <p className="personal">{connect.personal}</p>
        <div className="contact-links">
          <a href={`mailto:${email}`}>{email} <ArrowUpRightIcon /></a>
          <Resume />
        </div>
      </div>
      <ContactForm contactEmail={email} note={connect.formNote} />
      <footer>
        {content.socialLinks.map(({ href, label }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRightIcon /></a>
        ))}
        <a href="#home">Back to top <ArrowDownIcon /></a>
      </footer>
    </section>
  );
}

export default function PortfolioPage() {
  const progress = useRef(0);
  useFilm(progress);
  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <Hero progress={progress} />
        <Identity />
        <Expertise />
        <Work />
        <Proof />
        <Recommendations />
        <Connect />
      </main>
    </MotionConfig>
  );
}
