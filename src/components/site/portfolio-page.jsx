"use client";

import { useEffect, useRef } from "react";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { portfolioContent } from "@/lib/portfolio-content";

import ContactForm from "./contact-form";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  SocialIcon,
  SparkIcon,
} from "./icons";

const HeroCanvas = dynamic(() => import("./hero-canvas"), {
  ssr: false,
  loading: () => <div className="hero-canvas__fallback" aria-hidden="true" />,
});

function SectionIntro({ eyebrow, title, description }) {
  return (
    <div className="section-intro" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

export default function PortfolioPage() {
  const reducedMotion = useReducedMotion();
  const pageRef = useRef(null);
  const experienceRef = useRef(null);
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL?.trim();
  const contactEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || portfolioContent.connect.email;
  const resumeHref = resumeUrl || `mailto:${contactEmail}?subject=Resume%20Request`;
  const resumeLabel = resumeUrl ? "Open Resume" : "Request Resume";
  const socialLinks = portfolioContent.socialLinks.map((link) =>
    link.icon === "mail" ? { ...link, href: `mailto:${contactEmail}` } : link
  );

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 48,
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

      gsap.utils.toArray("[data-case-card]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            y: 72,
            rotateX: -8,
            scale: 0.97,
          },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1.05,
            delay: index * 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray("[data-case-art]").forEach((element) => {
        gsap.fromTo(
          element,
          {
            yPercent: -6,
            scale: 1.02,
          },
          {
            yPercent: 6,
            scale: 1.08,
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

      gsap.utils.toArray("[data-experience-card]").forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            x: -36,
          },
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.8,
            delay: index * 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      if (experienceRef.current) {
        gsap.fromTo(
          "[data-experience-line]",
          {
            scaleY: 0,
          },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: experienceRef.current,
              start: "top 76%",
              end: "bottom 64%",
              scrub: true,
            },
          }
        );
      }
    }, pageRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div className="portfolio-shell" ref={pageRef}>
      <div className="page-orb page-orb--cyan" aria-hidden="true" />
      <div className="page-orb page-orb--amber" aria-hidden="true" />
      <div className="page-grid" aria-hidden="true" />

      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand-mark" href="#home">
            <span className="brand-mark__name">{portfolioContent.site.name}</span>
            <span className="brand-mark__meta">{portfolioContent.site.role}</span>
          </a>

          <nav aria-label="Primary" className="site-nav">
            {portfolioContent.navigation.map((item) => (
              <a className="site-nav__link" href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="button button--secondary button--header"
            href={resumeHref}
            rel={resumeUrl ? "noreferrer" : undefined}
            target={resumeUrl ? "_blank" : undefined}
          >
            {resumeLabel}
            <ArrowUpRightIcon />
          </a>
        </div>
      </header>

      <main className="site-main">
        <section className="hero-section" id="home">
          <div className="hero-section__inner">
            <motion.div
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              className="hero-copy"
              initial={reducedMotion ? false : { opacity: 0, y: 34 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-badge-row">
                <span className="eyebrow">{portfolioContent.hero.eyebrow}</span>
                <span className="availability-pill">{portfolioContent.site.availability}</span>
              </div>

              <h1 className="hero-title">{portfolioContent.hero.headline}</h1>
              <p className="hero-summary">{portfolioContent.hero.summary}</p>

              <div className="hero-actions">
                <motion.a
                  className="button button--primary"
                  href={portfolioContent.hero.primaryCta.href}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                >
                  {portfolioContent.hero.primaryCta.label}
                  <ArrowDownIcon />
                </motion.a>

                <motion.a
                  className="button button--secondary"
                  href={resumeHref}
                  rel={resumeUrl ? "noreferrer" : undefined}
                  target={resumeUrl ? "_blank" : undefined}
                  whileHover={reducedMotion ? undefined : { y: -2 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                >
                  {resumeUrl ? portfolioContent.hero.secondaryCta.label : resumeLabel}
                  <ArrowUpRightIcon />
                </motion.a>
              </div>

              <div className="hero-proof-grid">
                {portfolioContent.hero.proofPoints.map((item) => (
                  <article className="hero-proof-card" key={item.label}>
                    <p className="hero-proof-card__value">{item.value}</p>
                    <p className="hero-proof-card__label">{item.label}</p>
                  </article>
                ))}
              </div>
            </motion.div>

            <motion.div
              animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              className="hero-visual"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 30 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hero-visual__frame">
                <HeroCanvas />

                <div className="hero-visual__caption">
                  <span>{portfolioContent.site.location}</span>
                  <span>{portfolioContent.hero.visualNote}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section aria-label="Core themes" className="proof-strip">
          <div className="proof-strip__track">
            {[...portfolioContent.proofStrip, ...portfolioContent.proofStrip].map((item, index) => (
              <span className="proof-strip__item" key={`${item}-${index}`}>
                <SparkIcon />
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-shell section-shell--about">
            <SectionIntro
              description={portfolioContent.about.paragraphs[0]}
              eyebrow={portfolioContent.about.eyebrow}
              title={portfolioContent.about.title}
            />

            <div className="about-panel" data-reveal>
              <p>{portfolioContent.about.paragraphs[1]}</p>
            </div>

            <div className="principles-grid" data-reveal>
              {portfolioContent.about.principles.map((principle) => (
                <article className="principle-card" key={principle.title}>
                  <span className="principle-card__index" />
                  <h3>{principle.title}</h3>
                  <p>{principle.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="capabilities">
          <div className="section-shell">
            <SectionIntro
              description={portfolioContent.capabilities.description}
              eyebrow={portfolioContent.capabilities.eyebrow}
              title={portfolioContent.capabilities.title}
            />

            <div className="capability-grid">
              {portfolioContent.capabilities.groups.map((group) => (
                <article className="capability-card" data-reveal key={group.title}>
                  <div className="capability-card__topline">
                    <span className="eyebrow eyebrow--muted">{group.title}</span>
                  </div>
                  <p className="capability-card__summary">{group.summary}</p>
                  <div className="tag-list">
                    {group.tools.map((tool) => (
                      <span className="tag-chip" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--work" id="work">
          <div className="section-shell">
            <SectionIntro
              description={portfolioContent.caseStudies.description}
              eyebrow={portfolioContent.caseStudies.eyebrow}
              title={portfolioContent.caseStudies.title}
            />

            <div className="case-study-stack">
              {portfolioContent.caseStudies.items.map((study, index) => (
                <article
                  className="case-study-card"
                  data-case-card
                  key={study.title}
                  style={{ top: `${96 + index * 28}px` }}
                >
                  <div className="case-study-card__copy">
                    <div className="case-study-card__meta">
                      <span className="case-study-card__number">
                        0{index + 1}
                      </span>
                      <span className="eyebrow eyebrow--muted">{study.category}</span>
                    </div>

                    <h3 className="case-study-card__title">{study.title}</h3>
                    <p className="case-study-card__summary">{study.summary}</p>

                    <div className="case-study-card__details">
                      <div>
                        <h4>Challenge</h4>
                        <p>{study.challenge}</p>
                      </div>
                      <div>
                        <h4>Intervention</h4>
                        <p>{study.intervention}</p>
                      </div>
                    </div>

                    <ul className="outcome-list">
                      {study.outcome.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="tag-list">
                      {study.stack.map((item) => (
                        <span className="tag-chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="case-study-card__visual">
                    <div className="case-study-poster" data-case-art>
                      <Image
                        alt={study.posterAlt}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 900px) 100vw, 40vw"
                        src={study.poster}
                      />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" ref={experienceRef}>
          <div className="section-shell">
            <SectionIntro
              eyebrow={portfolioContent.experience.eyebrow}
              title={portfolioContent.experience.title}
            />

            <div className="experience-layout">
              <div className="experience-rail" aria-hidden="true">
                <span className="experience-rail__base" />
                <span className="experience-rail__fill" data-experience-line />
              </div>

              <div className="experience-cards">
                {portfolioContent.experience.items.map((item) => (
                  <article className="experience-card" data-experience-card key={item.role}>
                    <div className="experience-card__meta">
                      <span className="experience-card__period">{item.period}</span>
                      <span className="experience-card__company">{item.company}</span>
                    </div>

                    <h3 className="experience-card__title">{item.role}</h3>
                    <p className="experience-card__summary">{item.summary}</p>

                    <ul className="experience-card__highlights">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="testimonials">
          <div className="section-shell">
            <SectionIntro
              eyebrow={portfolioContent.testimonials.eyebrow}
              title={portfolioContent.testimonials.title}
            />

            <div className="testimonial-grid">
              {portfolioContent.testimonials.items.map((item) => (
                <article className="testimonial-card" data-reveal key={item.name}>
                  <p className="testimonial-card__quote">
                    &quot;{item.quote}&quot;
                  </p>
                  <div className="testimonial-card__author">
                    <p className="testimonial-card__name">{item.name}</p>
                    <p className="testimonial-card__role">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--connect" id="connect">
          <div className="section-shell connect-layout">
            <div className="connect-copy" data-reveal>
              <SectionIntro
                description={portfolioContent.connect.description}
                eyebrow={portfolioContent.connect.eyebrow}
                title={portfolioContent.connect.title}
              />

              <div className="connect-actions">
                <a className="button button--primary" href={`mailto:${contactEmail}`}>
                  Email Directly
                  <ArrowUpRightIcon />
                </a>
                <a
                  className="button button--secondary"
                  href={resumeHref}
                  rel={resumeUrl ? "noreferrer" : undefined}
                  target={resumeUrl ? "_blank" : undefined}
                >
                  {resumeLabel}
                  <ArrowUpRightIcon />
                </a>
              </div>

              <div className="availability-grid">
                {portfolioContent.connect.availability.map((item) => (
                  <div className="availability-card" key={item}>
                    <span className="availability-card__dot" />
                    <p>{item}</p>
                  </div>
                ))}
              </div>

              <p className="connect-note">{portfolioContent.connect.formNote}</p>

              <div className="social-links" aria-label="Social links">
                {socialLinks.map((item) => (
                  <a
                    className="social-link"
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

            <div className="connect-form-panel" data-reveal>
              <ContactForm contactEmail={contactEmail} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
