"use client";

import { startTransition, useEffect, useMemo, useRef, useState } from "react";

import dynamic from "next/dynamic";
import Image from "next/image";
import Lenis from "lenis";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

import { portfolioContent } from "@/lib/portfolio-content";

import ContactForm from "./contact-form";
import { ArrowDownIcon, ArrowUpRightIcon, SocialIcon, SparkIcon } from "./icons";

const HeroCanvas = dynamic(() => import("./hero-canvas"), {
  ssr: false,
  loading: () => <div className="hero-canvas__fallback" aria-hidden="true" />,
});

function ToolRibbon({ items, reverse = false }) {
  const repeatedItems = [...items, ...items, ...items];

  return (
    <div className={`tool-ribbon ${reverse ? "tool-ribbon--reverse" : ""}`}>
      <div className="tool-ribbon__track" data-ribbon-track>
        {repeatedItems.map((item, index) => (
          <span className="tool-ribbon__item" key={`${item}-${index}`}>
            <SparkIcon />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChapterLead({ eyebrow, title, description, splitMode = "lines" }) {
  return (
    <div className="chapter-lead" data-fade-up>
      <p className="chapter-eyebrow">{eyebrow}</p>
      <h2 className="chapter-title" data-split={splitMode}>
        {title}
      </h2>
      {description ? <p className="chapter-description">{description}</p> : null}
    </div>
  );
}

export default function PortfolioPage() {
  const reducedMotion = useReducedMotion();
  const pageRef = useRef(null);
  const identitySectionRef = useRef(null);
  const capabilitiesSectionRef = useRef(null);
  const workSectionRef = useRef(null);
  const proofSectionRef = useRef(null);
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL?.trim();
  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || portfolioContent.connect.email;
  const resumeHref = resumeUrl || `mailto:${contactEmail}?subject=Resume%20Request`;
  const resumeLabel = resumeUrl ? "Open Resume" : "Request Resume";
  const socialLinks = portfolioContent.socialLinks.map((link) =>
    link.icon === "mail" ? { ...link, href: `mailto:${contactEmail}` } : link
  );

  const workPhases = useMemo(
    () =>
      portfolioContent.caseStudies.flatMap((study, studyIndex) =>
        study.beats.map((beat, beatIndex) => ({
          studyIndex,
          beatIndex,
          beat,
        }))
      ),
    []
  );

  const storyPhaseCount = portfolioContent.storyChapters.length;
  const capabilityPhaseCount = portfolioContent.capabilityBeats.length;
  const workPhaseCount = workPhases.length;
  const proofPhaseCount = portfolioContent.experienceItems.length;

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [activeCapabilityIndex, setActiveCapabilityIndex] = useState(0);
  const [activeWorkPhase, setActiveWorkPhase] = useState(0);
  const [activeProofIndex, setActiveProofIndex] = useState(0);

  const activeStory =
    portfolioContent.storyChapters[activeStoryIndex] ?? portfolioContent.storyChapters[0];
  const activeCapability =
    portfolioContent.capabilityBeats[activeCapabilityIndex] ??
    portfolioContent.capabilityBeats[0];
  const activeWork = workPhases[activeWorkPhase] ?? workPhases[0];
  const activeStudy =
    portfolioContent.caseStudies[activeWork?.studyIndex ?? 0] ?? portfolioContent.caseStudies[0];
  const activeProof =
    portfolioContent.experienceItems[activeProofIndex] ?? portfolioContent.experienceItems[0];
  const activeTestimonial =
    portfolioContent.testimonials[activeProofIndex % portfolioContent.testimonials.length] ??
    portfolioContent.testimonials[0];

  useEffect(() => {
    if (reducedMotion || !pageRef.current) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1,
    });

    let frameId = 0;
    const raf = (time) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };

    frameId = window.requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    const splitInstances = [];
    const refreshLenis = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", refreshLenis);

    const matchMedia = gsap.matchMedia();

    const createPinnedSequence = ({
      ref,
      pinSelector,
      steps,
      desktopScreens,
      mobileScreens,
      onStepChange,
    }) => {
      if (!ref.current || steps <= 0) {
        return;
      }

      const pinTarget = ref.current.querySelector(pinSelector);

      if (!pinTarget) {
        return;
      }

      const snapTo = steps > 1 ? 1 / (steps - 1) : false;

      matchMedia.add("(min-width: 861px)", () =>
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: () => `+=${window.innerHeight * desktopScreens}`,
          pin: pinTarget,
          scrub: 0.7,
          anticipatePin: 1,
          snap: snapTo
            ? {
                snapTo,
                duration: {
                  min: 0.14,
                  max: 0.3,
                },
                ease: "power1.inOut",
              }
            : false,
          onUpdate: (self) => {
            const nextStep = Math.min(steps - 1, Math.floor(self.progress * steps));
            onStepChange(nextStep);
          },
        })
      );

      matchMedia.add("(max-width: 860px)", () =>
        ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: () => `+=${window.innerHeight * mobileScreens}`,
          pin: pinTarget,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextStep = Math.min(steps - 1, Math.floor(self.progress * steps));
            onStepChange(nextStep);
          },
        })
      );
    };

    const context = gsap.context(() => {
      pageRef.current.querySelectorAll("[data-split]").forEach((element) => {
        const mode = element.dataset.split;
        const split = new SplitType(element, {
          types: mode === "chars" ? "lines,chars" : "lines,words",
          tagName: "span",
        });

        splitInstances.push(split);

        const targets = mode === "chars" ? split.chars : split.lines;
        const fromVars =
          mode === "chars"
            ? {
                yPercent: 118,
                opacity: 0,
                rotateX: -90,
              }
            : {
                yPercent: 110,
                opacity: 0,
              };

        const toVars = {
          yPercent: 0,
          opacity: 1,
          rotateX: 0,
          duration: mode === "chars" ? 1.05 : 1,
          stagger: mode === "chars" ? 0.018 : 0.08,
          ease: "power4.out",
        };

        if (element.dataset.hero === "true") {
          gsap.fromTo(targets, fromVars, {
            ...toVars,
            delay: 0.2,
          });
          return;
        }

        gsap.fromTo(targets, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray("[data-fade-up]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 54,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            delay: index * 0.02,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray("[data-drift]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            yPercent: index % 2 === 0 ? 8 : -8,
          },
          {
            yPercent: index % 2 === 0 ? -8 : 8,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray("[data-ribbon-track]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            xPercent: index % 2 === 0 ? 0 : -12,
          },
          {
            xPercent: index % 2 === 0 ? -12 : 0,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      createPinnedSequence({
        ref: identitySectionRef,
        pinSelector: "[data-identity-pin]",
        steps: storyPhaseCount,
        desktopScreens: Math.max(4.6, storyPhaseCount * 1.08),
        mobileScreens: Math.max(3.4, storyPhaseCount * 0.92),
        onStepChange: (nextStep) =>
          startTransition(() => {
            setActiveStoryIndex(nextStep);
          }),
      });

      createPinnedSequence({
        ref: capabilitiesSectionRef,
        pinSelector: "[data-capability-pin]",
        steps: capabilityPhaseCount,
        desktopScreens: Math.max(4.4, capabilityPhaseCount * 1.02),
        mobileScreens: Math.max(3.3, capabilityPhaseCount * 0.88),
        onStepChange: (nextStep) =>
          startTransition(() => {
            setActiveCapabilityIndex(nextStep);
          }),
      });

      gsap.fromTo(
        "[data-hero-object]",
        {
          yPercent: 10,
          rotate: -5,
        },
        {
          yPercent: -10,
          rotate: 5,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        "[data-film-poster]",
        {
          scale: 1.14,
          clipPath: "inset(18% 12% 18% 12% round 36px)",
        },
        {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 36px)",
          ease: "none",
          scrollTrigger: {
            trigger: workSectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );

      createPinnedSequence({
        ref: workSectionRef,
        pinSelector: "[data-work-pin]",
        steps: workPhaseCount,
        desktopScreens: Math.max(7.8, workPhaseCount * 0.8),
        mobileScreens: Math.max(5.4, workPhaseCount * 0.56),
        onStepChange: (nextStep) =>
          startTransition(() => {
            setActiveWorkPhase(nextStep);
          }),
      });

      createPinnedSequence({
        ref: proofSectionRef,
        pinSelector: "[data-proof-pin]",
        steps: proofPhaseCount,
        desktopScreens: Math.max(3.8, proofPhaseCount * 1.18),
        mobileScreens: Math.max(2.8, proofPhaseCount * 0.92),
        onStepChange: (nextStep) =>
          startTransition(() => {
            setActiveProofIndex(nextStep);
          }),
      });
    }, pageRef);

    ScrollTrigger.refresh();

    return () => {
      matchMedia.revert();
      context.revert();
      splitInstances.forEach((instance) => instance.revert());
      ScrollTrigger.removeEventListener("refresh", refreshLenis);
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [
    capabilityPhaseCount,
    proofPhaseCount,
    reducedMotion,
    storyPhaseCount,
    workPhaseCount,
  ]);

  return (
    <div className="film-shell" ref={pageRef}>
      <div className="film-shell__noise" aria-hidden="true" />
      <div className="film-shell__lines" aria-hidden="true" />
      <div className="film-shell__glow film-shell__glow--cold" aria-hidden="true" />
      <div className="film-shell__glow film-shell__glow--warm" aria-hidden="true" />

      <header className="film-header">
        <div className="film-header__inner">
          <a className="film-brand" href="#home">
            <span className="film-brand__name">{portfolioContent.site.name}</span>
            <span className="film-brand__role">{portfolioContent.site.role}</span>
          </a>

          <nav aria-label="Primary" className="film-nav">
            {portfolioContent.navigation.map((item) => (
              <a className="film-nav__link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="film-button film-button--ghost film-button--header"
            href={resumeHref}
            rel={resumeUrl ? "noreferrer" : undefined}
            target={resumeUrl ? "_blank" : undefined}
          >
            {resumeLabel}
            <ArrowUpRightIcon />
          </a>
        </div>
      </header>

      <main className="film-main">
        <section className="film-hero" id="home">
          <div className="film-hero__grid">
            <div className="film-hero__copy">
              <p className="chapter-eyebrow">{portfolioContent.hero.eyebrow}</p>
              <h1 className="film-hero__title" data-hero="true" data-split="chars">
                {portfolioContent.hero.headline}
              </h1>
              <p className="film-hero__support">{portfolioContent.hero.support}</p>

              <div className="film-hero__actions">
                <motion.a
                  className="film-button film-button--primary"
                  href={portfolioContent.hero.ctaPrimary.href}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                >
                  {portfolioContent.hero.ctaPrimary.label}
                  <ArrowDownIcon />
                </motion.a>

                <motion.a
                  className="film-button film-button--ghost"
                  href={resumeHref}
                  rel={resumeUrl ? "noreferrer" : undefined}
                  target={resumeUrl ? "_blank" : undefined}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                >
                  {resumeLabel}
                  <ArrowUpRightIcon />
                </motion.a>
              </div>

              <div className="film-hero__stats">
                {portfolioContent.hero.stats.map((item) => (
                  <article className="film-stat" key={item.label}>
                    <p className="film-stat__value">{item.value}</p>
                    <p className="film-stat__label">{item.label}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="film-hero__object" data-hero-object>
              <div className="film-hero__object-frame">
                <HeroCanvas />
                <div className="film-hero__object-note">
                  <span>{portfolioContent.site.location}</span>
                  <p>{portfolioContent.hero.sideNote}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="film-strip">
            <div className="film-strip__track" data-ribbon-track>
              {[...portfolioContent.hero.filmStrip, ...portfolioContent.hero.filmStrip].map(
                (item, index) => (
                  <span className="film-strip__item" key={`${item}-${index}`}>
                    <SparkIcon />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        <section
          className="film-chapter film-chapter--identity"
          id="identity"
          ref={identitySectionRef}
        >
          {reducedMotion ? (
            <div className="film-chapter__shell">
              <div className="film-chapter__rail">
                <p className="film-chapter__rail-label">Identity / About</p>
                <span className="film-chapter__rail-number">01</span>
              </div>

              <div className="story-stack">
                {portfolioContent.storyChapters.map((chapter, index) => (
                  <article className="story-panel" key={chapter.headline}>
                    <div className="story-panel__meta">
                      <span className="story-panel__index">0{index + 1}</span>
                      <span className="story-panel__eyebrow">{chapter.eyebrow}</span>
                    </div>
                    <h2 className="story-panel__headline">{chapter.headline}</h2>
                    <p className="story-panel__body">{chapter.body}</p>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="identity-film" data-identity-pin>
              <div className="identity-film__rail">
                <p className="film-chapter__rail-label">Identity / About</p>
                <span className="film-chapter__rail-number">01</span>
              </div>

              <div className="identity-film__stage">
                <span aria-hidden="true" className="identity-film__echo">
                  {activeStory.eyebrow}
                </span>

                <div className="identity-film__progress">
                  {portfolioContent.storyChapters.map((chapter, index) => (
                    <div
                      className={`identity-progress ${
                        index === activeStoryIndex ? "identity-progress--active" : ""
                      }`}
                      key={chapter.headline}
                    >
                      <span className="identity-progress__index">{`0${index + 1}`}</span>
                      <span className="identity-progress__label">{chapter.eyebrow}</span>
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.article
                    animate={{ opacity: 1, y: 0 }}
                    className="identity-film__panel"
                    exit={{ opacity: 0, y: 32 }}
                    initial={{ opacity: 0, y: 32 }}
                    key={activeStory.headline}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="identity-film__chapter">{`0${activeStoryIndex + 1}`}</span>
                    <h2 className="identity-film__headline">{activeStory.headline}</h2>
                    <p className="identity-film__body">{activeStory.body}</p>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          )}
        </section>

        <section
          className="film-chapter film-chapter--capabilities"
          id="capabilities"
          ref={capabilitiesSectionRef}
        >
          {reducedMotion ? (
            <div className="film-chapter__shell film-chapter__shell--wide">
              <ChapterLead
                description="The tools matter less than the operating advantage they create. This section is built as a story, not a tool inventory."
                eyebrow="Capabilities / Motion Story"
                title="I build the product surface, the system underneath it, and the confidence to ship it."
              />

              <div className="capability-sequence">
                {portfolioContent.capabilityBeats.map((beat, index) => (
                  <article className="capability-scene" key={beat.label}>
                    <div className="capability-scene__copy">
                      <span className="capability-scene__label">{beat.label}</span>
                      <h3 className="capability-scene__headline">{beat.headline}</h3>
                      <p className="capability-scene__body">{beat.body}</p>
                    </div>
                    <ToolRibbon items={beat.tools} reverse={index % 2 === 1} />
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="capability-film" data-capability-pin>
              <div className="capability-film__header">
                <ChapterLead
                  description="The tools matter less than the operating advantage they create. This chapter moves like a capability reel, not a skills grid."
                  eyebrow="Capabilities / Motion Story"
                  title="I build the product surface, the system underneath it, and the confidence to ship it."
                />

                <div className="capability-film__counter">
                  <span>{activeCapability.label}</span>
                  <span>{`0${activeCapabilityIndex + 1}`}</span>
                </div>
              </div>

              <div className="capability-film__body">
                <span aria-hidden="true" className="capability-film__ghost" data-drift>
                  {activeCapability.label}
                </span>

                <AnimatePresence mode="wait">
                  <motion.article
                    animate={{ opacity: 1, y: 0 }}
                    className="capability-film__copy"
                    exit={{ opacity: 0, y: 24 }}
                    initial={{ opacity: 0, y: 24 }}
                    key={activeCapability.label}
                    transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="capability-film__label">{activeCapability.label}</span>
                    <h3 className="capability-film__headline">{activeCapability.headline}</h3>
                    <p className="capability-film__text">{activeCapability.body}</p>

                    <div className="capability-film__toolset">
                      {activeCapability.tools.map((tool) => (
                        <span className="capability-film__tool" key={tool}>
                          {tool}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </AnimatePresence>

                <div className="capability-film__ribbons">
                  <ToolRibbon items={activeCapability.tools} />
                  <ToolRibbon
                    items={portfolioContent.capabilityBeats.map((beat) => beat.label)}
                    reverse
                  />
                </div>

                <div className="capability-film__index">
                  {portfolioContent.capabilityBeats.map((beat, index) => (
                    <div
                      className={`capability-index ${
                        index === activeCapabilityIndex ? "capability-index--active" : ""
                      }`}
                      key={beat.label}
                    >
                      <span className="capability-index__number">{`0${index + 1}`}</span>
                      <span className="capability-index__label">{beat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="film-chapter film-chapter--work" id="work" ref={workSectionRef}>
          {reducedMotion ? (
            <div className="work-story-stack">
              <ChapterLead
                description="Three case studies unfold through context, challenge, intervention, and outcome."
                eyebrow="Featured Work / Scroll Narrative"
                title="The work still reads as a story, even when motion is reduced."
              />

              {portfolioContent.caseStudies.map((study, studyIndex) => (
                <article className="work-story" key={study.title}>
                  <div className="work-film__visual">
                    <div className="work-film__poster">
                      <Image
                        alt={study.posterAlt}
                        fill
                        priority={studyIndex === 0}
                        sizes="(max-width: 980px) 100vw, 48vw"
                        src={study.poster}
                      />
                    </div>
                  </div>

                  <div className="work-film__copy-inner">
                    <span className="work-film__category">{study.category}</span>
                    <h3 className="work-film__title">{study.title}</h3>
                    <p className="work-film__summary">{study.summary}</p>

                    <div className="work-film__beats">
                      {study.beats.map((beat) => (
                        <article className="work-beat work-beat--active" key={beat.label}>
                          <span className="work-beat__label">{beat.label}</span>
                          <p className="work-beat__text">{beat.text}</p>
                        </article>
                      ))}
                    </div>

                    <div className="work-film__meta-row">
                      <ul className="work-film__outcomes">
                        {study.outcomes.map((outcome) => (
                          <li key={outcome}>{outcome}</li>
                        ))}
                      </ul>

                      <div className="work-film__stack">
                        {study.stack.map((item) => (
                          <span className="work-film__stack-item" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="work-film" data-work-pin>
              <div className="work-film__header">
                <ChapterLead
                  description="Three case studies unfold as one pinned sequence: context, challenge, intervention, outcome."
                  eyebrow="Featured Work / Scroll Narrative"
                  title="The work is not just presented. It is revealed in sequence."
                />

                <div className="work-film__pagination">
                  <span>{`0${activeWork.studyIndex + 1}`}</span>
                  <span>{`0${portfolioContent.caseStudies.length}`}</span>
                </div>
              </div>

              <div className="work-film__body">
                <div className="work-film__visual">
                  <AnimatePresence mode="wait">
                    <motion.div
                      animate={{ opacity: 1, scale: 1 }}
                      className="work-film__poster"
                      data-film-poster
                      exit={{ opacity: 0.45, scale: 0.96 }}
                      initial={{ opacity: 0, scale: 1.08 }}
                      key={activeStudy.poster}
                      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Image
                        alt={activeStudy.posterAlt}
                        fill
                        priority
                        sizes="(max-width: 980px) 100vw, 48vw"
                        src={activeStudy.poster}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="work-film__copy">
                  <AnimatePresence mode="wait">
                    <motion.div
                      animate={{ opacity: 1, y: 0 }}
                      className="work-film__copy-inner"
                      exit={{ opacity: 0, y: 24 }}
                      initial={{ opacity: 0, y: 24 }}
                      key={`${activeWork.studyIndex}-${activeWork.beatIndex}`}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="work-film__category">{activeStudy.category}</span>
                      <h3 className="work-film__title">{activeStudy.title}</h3>
                      <p className="work-film__summary">{activeStudy.summary}</p>

                      <div className="work-film__beats">
                        {activeStudy.beats.map((beat, index) => {
                          const isActive = index === activeWork.beatIndex;
                          const isComplete = index < activeWork.beatIndex;

                          return (
                            <article
                              className={`work-beat ${isActive ? "work-beat--active" : ""} ${
                                isComplete ? "work-beat--complete" : ""
                              }`}
                              key={beat.label}
                            >
                              <span className="work-beat__label">{beat.label}</span>
                              <p className="work-beat__text">{beat.text}</p>
                            </article>
                          );
                        })}
                      </div>

                      <div className="work-film__meta-row">
                        <ul className="work-film__outcomes">
                          {activeStudy.outcomes.map((outcome) => (
                            <li key={outcome}>{outcome}</li>
                          ))}
                        </ul>

                        <div className="work-film__stack">
                          {activeStudy.stack.map((item) => (
                            <span className="work-film__stack-item" key={item}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="film-chapter film-chapter--proof" id="proof" ref={proofSectionRef}>
          {reducedMotion ? (
            <div className="proof-story-stack">
              <ChapterLead
                description="Roles and testimonials stay paired so the proof still supports the narrative."
                eyebrow="Experience + Proof"
                title="The pattern stays the same: clearer thinking, sharper execution, stronger momentum."
              />

              {portfolioContent.experienceItems.map((item, index) => {
                const testimonial =
                  portfolioContent.testimonials[index % portfolioContent.testimonials.length];

                return (
                  <article className="proof-story" key={item.period}>
                    <div className="proof-film__experience">
                      <span className="proof-film__company">{item.company}</span>
                      <h3 className="proof-film__role">{item.role}</h3>
                      <p className="proof-film__summary">{item.summary}</p>
                      <ul className="proof-film__highlights">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    <blockquote className="proof-film__quote">
                      <p>&quot;{testimonial.quote}&quot;</p>
                      <footer>
                        <span>{testimonial.name}</span>
                        <span>{testimonial.role}</span>
                      </footer>
                    </blockquote>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="proof-film" data-proof-pin>
              <div className="proof-film__header">
                <ChapterLead
                  description="Roles and testimonials are fused into one sequence so the proof supports the story instead of interrupting it."
                  eyebrow="Experience + Proof"
                  title="The pattern stays the same: clearer thinking, sharper execution, stronger momentum."
                />

                <div className="proof-film__counter">
                  <span>{activeProof.period}</span>
                  <span>{`0${activeProofIndex + 1}`}</span>
                </div>
              </div>

              <div className="proof-film__body">
                <div className="proof-film__timeline">
                  {portfolioContent.experienceItems.map((item, index) => (
                    <div
                      className={`proof-marker ${
                        index === activeProofIndex ? "proof-marker--active" : ""
                      }`}
                      key={item.period}
                    >
                      <span className="proof-marker__period">{item.period}</span>
                      <span className="proof-marker__role">{item.role}</span>
                    </div>
                  ))}
                </div>

                <div className="proof-film__panels">
                  <AnimatePresence mode="wait">
                    <motion.article
                      animate={{ opacity: 1, y: 0 }}
                      className="proof-film__experience"
                      exit={{ opacity: 0, y: 24 }}
                      initial={{ opacity: 0, y: 24 }}
                      key={activeProof.role}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="proof-film__company">{activeProof.company}</span>
                      <h3 className="proof-film__role">{activeProof.role}</h3>
                      <p className="proof-film__summary">{activeProof.summary}</p>
                      <ul className="proof-film__highlights">
                        {activeProof.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </motion.article>
                  </AnimatePresence>

                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      animate={{ opacity: 1, x: 0 }}
                      className="proof-film__quote"
                      exit={{ opacity: 0, x: 18 }}
                      initial={{ opacity: 0, x: 18 }}
                      key={activeTestimonial.name}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>&quot;{activeTestimonial.quote}&quot;</p>
                      <footer>
                        <span>{activeTestimonial.name}</span>
                        <span>{activeTestimonial.role}</span>
                      </footer>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="film-chapter film-chapter--connect" id="connect">
          <div className="film-chapter__shell film-chapter__shell--wide connect-stage">
            <div className="connect-stage__copy" data-fade-up>
              <ChapterLead
                description={portfolioContent.connect.description}
                eyebrow={portfolioContent.connect.eyebrow}
                title={portfolioContent.connect.title}
              />

              <div className="connect-stage__actions">
                <a className="film-button film-button--primary" href={`mailto:${contactEmail}`}>
                  Email Directly
                  <ArrowUpRightIcon />
                </a>
                <a
                  className="film-button film-button--ghost"
                  href={resumeHref}
                  rel={resumeUrl ? "noreferrer" : undefined}
                  target={resumeUrl ? "_blank" : undefined}
                >
                  {resumeLabel}
                  <ArrowUpRightIcon />
                </a>
              </div>

              <div className="connect-stage__services">
                {portfolioContent.connect.availability.map((item) => (
                  <div className="connect-stage__service" key={item}>
                    <span className="connect-stage__service-mark" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>

              <p className="connect-stage__note">{portfolioContent.connect.formNote}</p>

              <div className="connect-stage__socials" aria-label="Social links">
                {socialLinks.map((item) => (
                  <a
                    className="connect-stage__social"
                    href={item.href}
                    key={item.label}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                  >
                    <SocialIcon kind={item.icon} />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="connect-stage__form" data-fade-up>
              <ContactForm contactEmail={contactEmail} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
