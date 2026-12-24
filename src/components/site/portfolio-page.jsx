"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { portfolioContent as content } from "@/lib/portfolio-content";
import ContactForm from "./contact-form";
import { ArrowDownIcon, ArrowUpRightIcon, ChatIcon, LocationIcon } from "./icons";
import useFilm from "./use-film";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });
const { site, intro, hero, navigation, connect, storyChapters, toolkit, caseStudies, experienceItems, testimonials } = content;
const featured = content.featured.map((title) => caseStudies.find((study) => study.title === title));
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || connect.email;
const resume = process.env.NEXT_PUBLIC_RESUME_URL?.trim();
const number = (i) => String(i + 1).padStart(2, "0");

function Intro() {
  return (
    <div className="intro">
      <div className="curtain" /><div className="curtain" />
      <div className="loader" aria-hidden="true"><span>0</span>%<div><i /></div></div>
      <div className="manifesto">
        <div>{intro.words.map((word) => <span key={word}>{word}<b>.</b></span>)}</div>
        <p>{intro.line}</p>
      </div>
      <button className="micro" type="button">Skip intro &rarr;</button>
    </div>
  );
}

function ResumeContent() {
  return (
    <article>
      <h2>{site.name}</h2>
      <p>{site.role} / {site.location} / <a href={content.socialLinks[0].href}>LinkedIn</a></p>
      <p className="lead">{hero.support}</p>
      {experienceItems.map(({ company, period, role, summary }) => (
        <div key={company}>
          <h3>{company} / {role}</h3>
          <p className="micro">{period}</p>
          <p>{summary}</p>
        </div>
      ))}
      <h3>Toolkit</h3>
      <p>{toolkit.flatMap(({ tools }) => tools).join(", ")}</p>
    </article>
  );
}

function HighlightFirst({ text, tag: Tag = "b" }) {
  const [first, ...rest] = text.split(" ");
  return <><Tag>{first}</Tag> {rest.join(" ")}</>;
}

function DialogActions({ printable = false }) {
  return (
    <form method="dialog" className="dialog-actions">
      {printable && <button type="button" onClick={() => window.print()}>Print / Save PDF</button>}
      <button className="dismiss" aria-label="Close">&times;</button>
    </form>
  );
}

function Resume() {
  const dialog = useRef(null);
  if (resume) {
    return <a className="resume" href={resume} target="_blank" rel="noreferrer">Resume</a>;
  }
  return (
    <>
      <button type="button" className="resume" onClick={() => dialog.current.showModal()} aria-haspopup="dialog">
        Resume
      </button>
      <dialog ref={dialog} className="reader cv" aria-label="Resume" data-lenis-prevent="">
        <DialogActions printable />
        <ResumeContent />
      </dialog>
    </>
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
      <a className="brand" href="#home" aria-label={site.name} onClick={() => setOpen(false)}>
        T<span>J_</span>
      </a>
      <button type="button" ref={toggle} className="menu" aria-expanded={open} aria-controls="nav"
        aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="nav" aria-label="Primary">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}{href === "#connect" && <ChatIcon />}
          </a>
        ))}
      </nav>
      <div className="reading-progress" />
    </header>
  );
}

function Sculpture({ progress }) {
  const [ready, setReady] = useState(false);
  return (
    <div className="scene" aria-hidden="true">
      <div className="art">
        <div className="orbital">
          {!ready && <div className="fallback" />}
          <HeroCanvas progress={progress} onReady={setReady} />
        </div>
        <span className="cross" /><span className="cross" />
        <span className="cross" /><span className="cross" />
      </div>
    </div>
  );
}

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="local-time">
      <span className="location"><LocationIcon />{site.location}</span>
      {time && <time dateTime={time}>{time} IST</time>}
    </span>
  );
}

function Hero() {
  const aboutDialog = useRef(null);
  const { about } = content;
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <div className="hero-meta micro">
          <span>{site.role}</span>
          <span className="availability micro"><i /> {site.availability}</span>
        </div>
        <h1 aria-label={site.name}>
          {site.name.split(" ").map((line) => (
            <span className="line" key={line} aria-hidden="true">
              <span className="headline">{line}</span>
            </span>
          ))}
        </h1>
        <p>
          {hero.support}{" "}
          <button type="button" className="about-link" aria-haspopup="dialog"
            onClick={() => aboutDialog.current.showModal()}>
            {about.label} <ArrowUpRightIcon />
          </button>
        </p>
        <div className="actions">
          <motion.a className="button" href={hero.ctaPrimary.href}
            whileHover={{ y: -4 }} whileTap={{ scale: .96 }}>
            {hero.ctaPrimary.label}
          </motion.a>
          <Resume />
        </div>
        <div className="stats">
          {hero.stats.map(([value, label]) => (
            <div key={label}><strong>{value}<b>+</b></strong><span className="micro">{label}</span></div>
          ))}
        </div>
      </div>
      <div className="hero-base micro">
        <a href="#identity"><span className="scroll-line" />Scroll to explore</a>
        <LocalTime />
      </div>
      <dialog ref={aboutDialog} className="reader about" aria-labelledby="about-title" data-lenis-prevent="">
        <DialogActions />
        <article>
          <div>
            <div className="micro">{site.role} / <span className="location"><LocationIcon />{site.location}</span></div>
            <h2 id="about-title"><HighlightFirst text={site.name} /></h2>
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <Image src={about.portrait} alt={site.name} width={960} height={1280}
            sizes="(max-width: 800px) 90vw, 620px" />
        </article>
      </dialog>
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
      {storyChapters.map(({ headline, body }, i) => (
        <article className="frame statement" key={headline}>
          <div className="words">
            <div className="micro">How I work &nbsp; / &nbsp; {number(i)}</div>
            <h2><HighlightFirst text={headline} tag="mark" /></h2>
            <p>{body}</p>
          </div>
        </article>
      ))}
    </Chapter>
  );
}

function Toolkit() {
  return (
    <section id="capabilities" aria-labelledby="toolkit-title">
      <div className="micro">03 / Stack</div>
      <h2 id="toolkit-title">My toolkit</h2>
      <dl>
        {toolkit.map(({ label, tools }) => (
          <div className="tool-row" key={label}>
            <dt className="micro">{label}</dt>
            <dd>{tools.map((tool) => <span key={tool}>{tool}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Work() {
  const [selected, setSelected] = useState(null);
  const [nearby, setNearby] = useState(false);
  const showcase = useRef(null);
  const reader = useRef(null);
  useEffect(() => {
    // Offscreen horizontal slides otherwise start loading only as they enter the viewport.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: "100% 0px" });
    observer.observe(showcase.current);
    return () => observer.disconnect();
  }, []);
  const openStory = (study) => {
    setSelected(study);
    reader.current.showModal();
    reader.current.scrollTop = 0;
  };

  return (
    <>
      <section ref={showcase} id="work" aria-label="Featured projects">
        <div className="showcase">
          <div className="chapter-label micro">
            <span>02 / Selected work</span>
            <a className="skip-work" href="#projects">Project index <ArrowDownIcon /></a>
            <span className="counter"><span>01</span> / {number(featured.length - 1)}</span>
          </div>
          <div className="track">
            {featured.map((study) => (
              <button type="button" key={study.title} className="project" data-project={study.title}
                onClick={() => openStory(study)} aria-haspopup="dialog" aria-label={`Read ${study.title} case study`}>
                <Image src={study.poster} alt="" fill loading={nearby ? "eager" : "lazy"}
                  sizes="(max-width: 800px) 160vw, 120vw" />
                <span className="project-copy">
                  <strong>{study.title}</strong>
                  <span className="micro">{study.subhead}</span>
                  <span>{study.caption}</span>
                </span>
                <ArrowUpRightIcon />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" aria-labelledby="index-title">
        <div className="index-heading">
          <span className="ribbon" aria-hidden="true">{content.indexRibbon} / {content.indexRibbon} / {content.indexRibbon}</span>
          <h2 id="index-title"><mark>Project</mark> index</h2>
        </div>
        {caseStudies.map((study, i) => (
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
        <DialogActions />
        {selected && (
          <article>
            <div className="micro">{selected.category}</div>
            <h2 id="case-title">{selected.title}</h2>
            <div className="credit">{selected.credit}</div>
            <p className="lead">{selected.summary}</p>
            {selected.poster && <Image src={selected.poster} alt={selected.title + " interface"} width={960} height={720} sizes="(max-width: 800px) 90vw, 720px" />}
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
      {experienceItems.map(({ period, company, role, summary, products, productLayout }) => (
        <article className="frame proof" key={period}>
          <div className="words">
            <div className="period">{period}</div>
            <div className="micro">{role}</div>
            <h2>{company}</h2>
          </div>
          <div className="contributions">
            <p>{summary}</p>
            {products && (
              <div className="products" data-layout={productLayout}>
                {products.map(([name, category]) => (
                  <span key={name}><strong>{name}</strong> {productLayout === "inline" ? "-" : "/"} {category}</span>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </Chapter>
  );
}

function Recommendations() {
  return (
    <section id="testimonials" className="recommendations" aria-labelledby="quotes-title">
      <div className="chapter-label micro"><span>05 / Testimonials</span></div>
      <h2 id="quotes-title">What they say</h2>
      <div className="quotes">
        {testimonials.map(({ quote, summary, name, role, photo }) => (
          <figure key={name}>
            <blockquote>&ldquo;{quote ?? summary}&rdquo;</blockquote>
            <figcaption>
              {photo ? <Image className="avatar" src={photo} alt="" width={40} height={40} /> : (
                <span className="avatar" aria-hidden="true">{name.split(" ").map(part => part[0]).join("")}</span>
              )}
              <div><strong>{name}</strong>{role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="testimonial-signoff"><mark>{content.testimonialSignoff}</mark></p>
    </section>
  );
}

function Connect() {
  return (
    <section id="connect">
      <div className="closing">
        <div className="availability micro"><i /> {site.availability}</div>
        <h2 aria-label={connect.title}>
          {connect.title.split(" ").map((word, index) => (
            <span key={word}>{index === 0 ? word : <mark>{word}</mark>}</span>
          ))}
        </h2>
      </div>
      <div>
        <ContactForm contactEmail={email} />
        <div className="contact-links">
          <a href={`mailto:${email}`}>Email <ArrowUpRightIcon /></a>
          {content.socialLinks.map(({ href, label }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">{label} <ArrowUpRightIcon /></a>
          ))}
          {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRightIcon /></a>}
        </div>
      </div>
    </section>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([hero]) => setVisible(!hero.isIntersecting));
    observer.observe(document.getElementById("home"));
    return () => observer.disconnect();
  }, []);
  return visible && (
    <a className="back-top" href="#home" aria-label="Back to top"><ArrowDownIcon /></a>
  );
}

export default function PortfolioPage() {
  const progress = useRef(0);
  useFilm(progress);
  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <Navigation />
      <main>
        <div className="opening-story">
          <Sculpture progress={progress} />
          <div className="story-body">
            <Hero />
            <Identity />
          </div>
        </div>
        <Work />
        <Toolkit />
        <Proof />
        <Recommendations />
        <Connect />
        <BackToTop />
      </main>
      {!resume && <div className="print-resume"><ResumeContent /></div>}
    </MotionConfig>
  );
}
