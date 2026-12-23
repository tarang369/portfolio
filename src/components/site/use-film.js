import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

function opening() {
  const root = document.documentElement;
  if (!root.dataset.intro) return;

  const splits = Array.from(document.querySelectorAll(".headline"), (el) =>
    new SplitType(el, { types: "words,chars", tagName: "span" })
  );
  const skip = document.querySelector(".intro button");
  const percent = document.querySelector(".loader span");
  const line = document.querySelector(".loader i");
  const counter = { value: 0 };
  const update = () => {
    percent.textContent = Math.round(counter.value);
    line.style.transform = `scaleX(${counter.value / 100})`;
  };
  const finish = () => {
    delete root.dataset.intro;
    try { sessionStorage.setItem("tj:intro", "seen"); } catch { /* Storage is optional. */ }
  };
  const sequence = gsap.timeline({ paused: true })
    .to(counter, { value: 90, duration: .84, ease: "power2.out", onUpdate: update })
    .addLabel("waiting")
    .to(counter, { value: 100, duration: .21, ease: "none", onUpdate: update })
    .to(".loader", { opacity: 0, y: -16, duration: .22 }, "+=.09")
    .fromTo(".manifesto span", { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: .5, stagger: .13, ease: "power3.out" })
    .fromTo(".manifesto p", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .38 }, "-=.26")
    .to(".manifesto", { yPercent: -22, opacity: 0, duration: .33 }, "+=.86")
    .to(".curtain", { yPercent: (i) => i ? 101 : -101, ease: "power4.inOut", duration: .82 }, "-=.19")
    .call(finish)
    .from(".headline .char", { yPercent: 110, duration: .8, ease: "power4.out", stagger: .035 }, "-=.51")
    .from(".orbital", { scale: .72, opacity: 0, duration: 1.05, ease: "power3.out" }, "<")
    .from(".hero-copy > :not(h1)", { opacity: 0, y: 12, duration: .5, stagger: .06 }, "<.24");

  // The final 10% waits for the page and fonts, never for a WebGL context.
  let ready = false;
  let disposed = false;
  const proceed = () => {
    ready = true;
    if (!disposed && sequence.paused()) sequence.play();
  };
  const loaded = () => document.fonts.ready.then(proceed);
  if (document.readyState === "complete") loaded();
  else window.addEventListener("load", loaded);
  const limit = setTimeout(proceed, 2300);
  sequence.call(() => { if (!ready) sequence.pause(); }, null, "waiting").play();
  const skipIntro = () => {
    sequence.progress(1, true).pause();
    finish();
  };
  const key = (e) => {
    if (root.dataset.intro && ["Escape", "Tab", "PageDown", "ArrowDown", " "].includes(e.key)) skipIntro();
  };
  skip.addEventListener("click", skipIntro);
  window.addEventListener("keydown", key);
  return () => {
    disposed = true;
    clearTimeout(limit);
    skip.removeEventListener("click", skipIntro);
    window.removeEventListener("keydown", key);
    window.removeEventListener("load", loaded);
    sequence.revert();
    splits.forEach((split) => split.revert());
  };
}

function horizontalWork(compact) {
  const work = document.getElementById("work");
  const stage = work.querySelector(".showcase");
  const track = work.querySelector(".track");
  const slides = Array.from(track.children);
  const counter = work.querySelector(".counter span");
  if (slides.length < 2) return;
  const stride = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const distance = () => stride() * (slides.length - 1);
  const measure = () => {
    work.style.setProperty("--travel", Math.round(distance() * (compact ? 1 : .78)) + "px");
  };
  work.classList.add("horizontal");
  measure();
  const tween = gsap.to(track, {
    x: () => -distance(), ease: "none",
    scrollTrigger: {
      trigger: work, start: "top top", end: () => "+=" + (work.offsetHeight - stage.offsetHeight),
      invalidateOnRefresh: true, scrub: true, onRefreshInit: measure,
      onUpdate: ({ progress }) => {
        const current = Math.round(progress * (slides.length - 1));
        counter.textContent = String(current + 1).padStart(2, "0");
      },
    },
  });
  const focus = (event) => {
    const i = slides.indexOf(event.target);
    if (i < 0 || !event.target.matches(":focus-visible")) return;
    const { start, end } = tween.scrollTrigger;
    window.scrollTo({ top: start + (end - start) * i / (slides.length - 1), behavior: "instant" });
  };
  track.addEventListener("focusin", focus);
  return () => {
    track.removeEventListener("focusin", focus);
    work.classList.remove("horizontal");
    work.style.removeProperty("--travel");
  };
}

function sceneTimeline(section, compact) {
  const frames = Array.from(section.querySelectorAll(".frame"));
  const stage = section.querySelector(".stage");
  const timeline = gsap.timeline({ defaults: { ease: "none" } });
  const distance = compact ? 28 : 68;

  frames.forEach((frame, index) => {
    const previous = frames[index - 1];
    const enter = Math.max(0, index - .35);

    if (index) {
      gsap.set(frame, { autoAlpha: 0 });
      timeline.to(previous, { autoAlpha: 0, y: -distance, duration: .36 }, enter)
        .fromTo(frame, { y: distance }, { y: 0, autoAlpha: 1, duration: .38 }, enter + .13)
        .from(frame.querySelector("h2"), { yPercent: 35, duration: .5, ease: "power2.out" }, enter + .13);
    }

    const contributions = frame.querySelector(".contributions");
    if (contributions) timeline.fromTo(contributions, { y: distance, opacity: .65 }, { y: 0, opacity: 1, duration: .65 }, enter);
  });

  timeline.to(section.querySelector(".meter i"), { scaleX: 1, duration: frames.length }, 0);
  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => "+=" + (section.offsetHeight - stage.offsetHeight),
    animation: timeline,
    scrub: true,
    invalidateOnRefresh: false,
  });
}

export default function useFilm(progress) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    let initialAnchor = location.hash.slice(1);
    media.add({
      animate: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 800px)",
      mouse: "(pointer: fine)",
    }, ({ conditions: { animate, compact, mouse } }) => {
      if (!animate) {
        delete document.documentElement.dataset.intro;
        return;
      }
      const clearIntro = opening();
      const clearWork = horizontalWork(compact);

      const lenis = mouse ? new Lenis({
        lerp: .14,
        anchors: true,
        prevent: () => Boolean(document.documentElement.dataset.intro || document.querySelector("dialog[open]")),
      }) : null;
      const tick = (time) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      gsap.from(".tool-row", {
        y: 34, opacity: .2, stagger: .12,
        scrollTrigger: { trigger: "#capabilities dl", start: "top 96%", end: "top 52%", scrub: true },
      });
      const hero = document.getElementById("home");
      const scene = document.querySelector(".scene");
      const identity = document.getElementById("identity");
      const statementCount = identity.querySelectorAll(".frame").length;
      const syncHero = ({ progress: value }) => {
        hero.style.setProperty("--scroll", value);
        if (compact) scene.style.setProperty("--transition", value);
      };
      ScrollTrigger.create({
        trigger: hero, start: "top top", end: "bottom top",
        onUpdate: syncHero, onRefresh: syncHero,
      });

      // One unit for the hero, then one per statement, matching sceneTimeline's meter.
      let split = 1;
      const syncSculpture = ({ progress: value }) => {
        const beat = value <= split ? value / split : 1 + (value - split) / (1 - split) * statementCount;
        // On phones the model moves out of view between the hero and the pinned stage.
        // Keep the drafting sweep visible after the mobile transition.
        progress.current = compact && beat < 1.55 ? Math.max(0, (beat - .78) / .77) * 1.55 : beat;
      };
      ScrollTrigger.create({
        trigger: ".opening-story", start: "top top", end: "bottom bottom",
        onUpdate: syncSculpture,
        onRefresh: (trigger) => {
          split = Math.min(1, hero.offsetHeight / (trigger.end - trigger.start));
          syncSculpture(trigger);
        },
      });
      gsap.fromTo(".art", { autoAlpha: 1 }, {
        autoAlpha: 0, ease: "none",
        scrollTrigger: { trigger: "#work", start: "top 100%", end: "top 55%", scrub: true },
      });
      gsap.fromTo(".ribbon", { xPercent: -4 }, {
        xPercent: -52, ease: "none",
        scrollTrigger: { trigger: "#projects", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.from(".quotes figure", {
        opacity: .25, y: 20, stagger: .08,
        scrollTrigger: { trigger: ".quotes", start: "top 98%", end: "top 55%", scrub: true },
      });

      // Measure real line wraps before committing to a sticky layout.
      const chapters = Array.from(document.querySelectorAll(".chapter"));
      const fit = () => {
        chapters.forEach((section) => section.classList.add("pinned"));
        const fits = chapters.map((section) => {
          const room = section.querySelector(".frames").clientHeight;
          return Array.from(section.querySelectorAll(".frame")).every((frame) =>
            frame.offsetHeight <= room + 1
          );
        });
        chapters.forEach((section, i) => section.classList.toggle("pinned", fits[i]));
      };
      let scenes;
      const setup = () => {
        scenes?.revert();
        fit();
        scenes = gsap.context(() => {
          chapters.forEach((section) => {
            if (section.classList.contains("pinned")) {
              sceneTimeline(section, compact);
            } else {
              section.querySelectorAll(".frame").forEach((frame) => {
                gsap.from(frame, {
                  y: 32, opacity: .3,
                  scrollTrigger: { trigger: frame, start: "top 98%", end: "top 70%", scrub: true },
                });
              });
            }
          });
        });
        lenis?.resize();
        ScrollTrigger.refresh();
      };
      setup();
      gsap.from(".closing h2", {
        yPercent: 35, opacity: .1,
        scrollTrigger: { trigger: "#connect", start: "top 92%", end: "top 38%", scrub: true },
      });
      gsap.to(".reading-progress", {
        scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });

      let timeout;
      let active = true;
      const resize = () => {
        clearTimeout(timeout);
        timeout = setTimeout(setup, 160);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(document.querySelector(".hero"));
      document.fonts.ready.then(() => {
        if (!active) return;
        resize();
        if (initialAnchor) document.getElementById(initialAnchor)?.scrollIntoView();
        initialAnchor = "";
      });

      return () => {
        active = false;
        clearTimeout(timeout);
        observer.disconnect();
        scenes?.revert();
        chapters.forEach((section) => section.classList.remove("pinned"));
        gsap.ticker.remove(tick);
        lenis?.destroy();
        clearIntro?.();
        clearWork?.();
        hero.style.removeProperty("--scroll");
        scene.style.removeProperty("--transition");
        progress.current = 0;
      };
    });
    return () => media.revert();
  }, [progress]);
}
