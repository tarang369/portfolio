import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

function sceneTimeline(section, compact) {
  const frames = Array.from(section.querySelectorAll(".frame"));
  const stage = section.querySelector(".stage");
  const timeline = gsap.timeline({ defaults: { ease: "none" } });
  const distance = compact ? 28 : 68;
  let cursor = 0;

  frames.forEach((frame, index) => {
    const beats = Array.from(frame.querySelectorAll(".beat"));
    const length = beats.length || 1;
    const previous = frames[index - 1];
    const enter = Math.max(0, cursor - .35);

    if (index) {
      gsap.set(frame, { autoAlpha: 0 });
      timeline.to(previous, { autoAlpha: 0, y: -distance, duration: .36 }, enter)
        .fromTo(frame, { y: distance }, { y: 0, autoAlpha: 1, duration: .38 }, enter + .13)
        .from(frame.querySelector("h2"), { yPercent: 35, duration: .5, ease: "power2.out" }, enter + .13);
    }

    const contour = frame.querySelector(".contours");
    const ribbon = frame.querySelector(".ribbon");
    const contributions = frame.querySelector(".contributions");
    const poster = frame.querySelector(".poster");
    if (contour) timeline.fromTo(contour, { rotation: -24, scale: .82 }, { rotation: 36, scale: 1.2, duration: 1.3 }, enter);
    if (ribbon) timeline.fromTo(ribbon, { xPercent: index % 2 ? -46 : -16 }, { xPercent: index % 2 ? -16 : -46, duration: 1.3 }, enter);
    if (contributions) timeline.fromTo(contributions, { y: distance, opacity: .65 }, { y: 0, opacity: 1, duration: .65 }, enter);
    if (poster) {
      if (!compact && index) {
        timeline.from(poster, { clipPath: "inset(100% 0 0 0)", duration: .58, ease: "power2.out" }, enter);
      }
      const image = poster.querySelector("img");
      if (image) {
        timeline.fromTo(image, { scale: 1.08 }, { scale: 1, duration: length }, cursor);
      } else {
        poster.querySelectorAll("li").forEach((step, i) => {
          timeline.fromTo(step, { x: -12, opacity: .55 }, { x: 0, opacity: 1, duration: .4 }, cursor + i);
        });
      }
    }
    beats.forEach((beat, i) => {
      if (!i) return;
      gsap.set(beat, { autoAlpha: 0 });
      const start = cursor + i - .27;
      timeline.to(beats[i - 1], { autoAlpha: 0, y: -24, duration: .24 }, start)
        .fromTo(beat, { y: 25 }, { autoAlpha: 1, y: 0, duration: .3 }, start + .14);
    });
    cursor += length;
  });

  timeline.to(section.querySelector(".meter i"), { scaleX: 1, duration: cursor }, 0);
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
    media.add({
      animate: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 800px)",
      mouse: "(pointer: fine)",
    }, ({ conditions: { animate, compact, mouse } }) => {
      if (!animate) return;

      const lenis = mouse ? new Lenis({
        lerp: .14,
        anchors: true,
        prevent: () => Boolean(document.querySelector("dialog[open]")),
      }) : null;
      const tick = (time) => lenis?.raf(time * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      const splits = Array.from(document.querySelectorAll(".headline"), (el) =>
        new SplitType(el, { types: "words,chars", tagName: "span" })
      );
      gsap.from(".headline .char", {
        yPercent: 108, duration: .85, ease: "power4.out", stagger: .026,
      });
      gsap.from(".orbital", { scale: .8, opacity: 0, duration: 1.15, ease: "power3.out" });
      gsap.timeline({
        scrollTrigger: {
          trigger: "#home", start: "top top", end: "bottom top", scrub: true,
          onUpdate: (s) => { progress.current = s.progress; },
        },
      })
        .to(".hero-copy", { yPercent: -18, opacity: 0, ease: "none" }, 0)
        .to(".art", { scale: 1.32, yPercent: 18, ease: "none" }, 0);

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
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
      });

      return () => {
        active = false;
        clearTimeout(timeout);
        observer.disconnect();
        scenes?.revert();
        chapters.forEach((section) => section.classList.remove("pinned"));
        gsap.ticker.remove(tick);
        lenis?.destroy();
        splits.forEach((split) => split.revert());
        progress.current = 0;
      };
    });
    return () => media.revert();
  }, [progress]);
}
