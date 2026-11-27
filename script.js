// @ts-nocheck
/* =========================================================
   FORNO NERO — motion layer
   GSAP + ScrollTrigger · progressive enhancement
   ========================================================= */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SELECTOR_INTERACTIVE = 'a, button, [data-cursor="link"], input, select, textarea';

/* ---------------- Preloader → Hero ---------------- */
function buildHeroTimeline() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return { tl: gsap.timeline(), play: () => {} };

  const lines = hero.querySelectorAll("[data-hero-line]");
  const fades = hero.querySelectorAll("[data-hero-fade]");
  const tags = hero.querySelectorAll(".hero__tag");
  const plate = hero.querySelector(".hero__plate-wrap");
  const orbit = hero.querySelector(".hero__orbit");
  const ring = hero.querySelector(".hero__ring");
  const badge = hero.querySelector(".hero__badge");

  gsap.set(lines, { yPercent: 118 });
  gsap.set(fades, { y: 26, autoAlpha: 0 });
  gsap.set(tags, { y: 16, autoAlpha: 0 });
  gsap.set(plate, { scale: 0.88, autoAlpha: 0, rotate: -7 });
  gsap.set([orbit, ring, badge], { autoAlpha: 0, scale: 0.7 });

  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

  tl.to(plate, { scale: 1, autoAlpha: 1, rotate: 0, duration: 1.35, ease: "power4.out" }, 0.1)
    .to([orbit, badge], { autoAlpha: 1, scale: 1, duration: 1.1, stagger: 0.1 }, 0.35)
    .to(ring, { autoAlpha: 1, scale: 1, duration: 1.2 }, 0.3)
    .to(lines, { yPercent: 0, duration: 1.15, stagger: 0.12, ease: "power4.out" }, 0.25)
    .to(fades, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1 }, 0.65)
    .to(tags, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.12 }, 0.95);

  return {
    tl,
    play: () => {
      document.documentElement.classList.add("is-ready");
      tl.play(0);
    },
  };
}

/* ---------------- Main initializer ---------------- */
export function initSite() {
  if (typeof window === "undefined") return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cleanups = [];
  const heroTimeline = buildHeroTimeline();

  const ctx = gsap.context(() => {
    /* preloader */
    const pre = document.querySelector("[data-preloader]");
    const progressFill = pre?.querySelector(".pre-progress span");
    const percentEl = pre?.querySelector(".pre-percent");
    const preInner = pre?.querySelector(".pre-inner");

    if (!pre || reduce) {
      pre?.classList.add("is-done");
      if (reduce) {
        gsap.set(".hero [data-hero-line]", { yPercent: 0 });
        gsap.set(".hero [data-hero-fade], .hero__tag, .hero__plate-wrap, .hero__orbit, .hero__ring, .hero__badge", {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clearProps: "transform",
        });
      }
      heroTimeline.play();
    } else if (pre.classList.contains("is-done")) {
      heroTimeline.play();
    } else {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          pre.classList.add("is-done");
          heroTimeline.play();
        },
      });

      tl.to(".pre-brand-line", { scaleX: 1, duration: 0.8, ease: "power2.out" }, 0)
        .from(".pre-mark", { scale: 0.6, autoAlpha: 0, duration: 0.7, ease: "back.out(1.6)" }, 0)
        .from(".pre-word", { y: 18, autoAlpha: 0, duration: 0.7 }, 0.1)
        .from(".pre-sub", { y: 10, autoAlpha: 0, duration: 0.6 }, 0.25)
        .to(
          counter,
          {
            value: 100,
            duration: 1.5,
            ease: "power1.inOut",
            onUpdate: () => {
              const v = Math.round(counter.value);
              if (progressFill) progressFill.style.width = v + "%";
              if (percentEl) percentEl.textContent = String(v).padStart(3, "0") + " %";
            },
          },
          0.15
        )
        .to(preInner, { y: -18, autoAlpha: 0, duration: 0.45, ease: "power2.in" }, 1.65)
        .to(pre, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 1.85)
        .add(() => heroTimeline.play(), 1.95);

      cleanups.push(() => tl.kill());
    }

    /* header state */
    const header = document.querySelector(".site-header");
    const progress = document.querySelector(".scroll-progress");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 40);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        gsap.set(progress, { scaleX: max > 0 ? Math.min(y / max, 1) : 0 });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    /* active nav link */
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));
    if (sections.length && navLinks.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
            });
          });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((section) => observer.observe(section));
      cleanups.push(() => observer.disconnect());
    }

    /* hero mouse parallax */
    const hero = document.querySelector("[data-hero]");
    const plateWrap = document.querySelector(".hero__plate-wrap");
    if (hero && plateWrap && window.matchMedia("(pointer: fine)").matches && !reduce) {
      const xTo = gsap.quickTo(plateWrap, "x", { duration: 0.9, ease: "power3" });
      const yTo = gsap.quickTo(plateWrap, "y", { duration: 0.9, ease: "power3" });
      const rTo = gsap.quickTo(plateWrap, "rotate", { duration: 1.1, ease: "power3" });
      const onMove = (e) => {
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        xTo(nx * 26);
        yTo(ny * 22);
        rTo(nx * 3.2);
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
        rTo(0);
      };
      hero.addEventListener("mousemove", onMove);
      hero.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("mousemove", onMove);
        hero.removeEventListener("mouseleave", onLeave);
      });
    }

    /* hero scroll drift */
    if (!reduce) {
      gsap.to(".hero__visual", {
        yPercent: 9,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero__copy", {
        yPercent: -5,
        autoAlpha: 0.35,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "20% top", end: "bottom top", scrub: true },
      });

      /* floating hero tags */
      gsap.utils.toArray(".hero__tag").forEach((tag, i) => {
        gsap.to(tag, {
          y: i % 2 === 0 ? -10 : 8,
          duration: 2.6 + i * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.35,
        });
      });
    }

    /* reveal-on-scroll */
    const reveals = gsap.utils.toArray("[data-reveal]");
    reveals.forEach((el) => {
      if (reduce) {
        gsap.set(el, { clearProps: "all" });
        return;
      }
      const delay = parseFloat(el.getAttribute("data-reveal-delay") || "0");
      gsap.from(el, {
        y: 38,
        autoAlpha: 0,
        duration: 1,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    });

    gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
      const items = group.querySelectorAll("[data-reveal-child]");
      if (!items.length) return;
      if (reduce) {
        gsap.set(items, { clearProps: "all" });
        return;
      }
      gsap.from(items, {
        y: 42,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 84%", once: true },
      });
    });

    gsap.utils.toArray("[data-reveal-img]").forEach((el) => {
      if (reduce) return;
      gsap.fromTo(
        el,
        { clipPath: "inset(0 0 100% 0)", scale: 1.12 },
        {
          clipPath: "inset(0 0 0% 0)",
          scale: 1,
          duration: 1.35,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }
      );
    });

    gsap.utils.toArray("[data-split]").forEach((heading) => {
      const lines = heading.querySelectorAll(".split-line > span");
      if (!lines.length || reduce) return;
      gsap.from(lines, {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: { trigger: heading, start: "top 88%", once: true },
      });
    });

    /* parallax backgrounds */
    gsap.utils.toArray("[data-parallax]").forEach((el) => {
      if (reduce) return;
      const strength = parseFloat(el.getAttribute("data-parallax") || "10");
      gsap.fromTo(
        el,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("[data-parallax-wrap]") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    /* counters */
    gsap.utils.toArray("[data-count]").forEach((el) => {
      const target = parseFloat(el.getAttribute("data-count") || "0");
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const obj = { value: 0 };
      if (reduce) {
        return;
      }
      gsap.to(obj, {
        value: target,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = obj.value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          });
        },
      });
    });

    /* infinite marquees */
    if (!reduce) {
      gsap.utils.toArray("[data-marquee]").forEach((marquee) => {
        const track = marquee.querySelector(".marquee__track");
        if (!track) return;
        const duration = parseFloat(marquee.getAttribute("data-speed") || "28");
        const reverse = marquee.getAttribute("data-reverse") === "true";
        gsap.set(track, { xPercent: reverse ? -50 : 0 });
        gsap.to(track, {
          xPercent: reverse ? 0 : -50,
          duration,
          ease: "none",
          repeat: -1,
        });
      });

      /* slow rotation of decorative stamps */
      gsap.utils.toArray("[data-rotate-slow]").forEach((el) => {
        gsap.to(el, {
          rotate: 360,
          duration: parseFloat(el.getAttribute("data-rotate-slow") || "40"),
          ease: "none",
          repeat: -1,
          transformOrigin: "50% 50%",
        });
      });
    }

    /* footer wordmark drift */
    if (!reduce) {
      gsap.fromTo(
        ".footer__wordmark",
        { xPercent: -3 },
        {
          xPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: ".site-footer",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }

    /* custom cursor */
    const dot = document.querySelector("[data-cursor-dot]");
    const cursorRing = document.querySelector("[data-cursor-ring]");
    if (dot && cursorRing && window.matchMedia("(pointer: fine)").matches && !reduce) {
      gsap.set([dot, cursorRing], { xPercent: 0, yPercent: 0, autoAlpha: 0 });
      const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2" });
      const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2" });
      const ringX = gsap.quickTo(cursorRing, "x", { duration: 0.5, ease: "power3" });
      const ringY = gsap.quickTo(cursorRing, "y", { duration: 0.5, ease: "power3" });

      const onMove = (e) => {
        dotX(e.clientX);
        dotY(e.clientY);
        ringX(e.clientX);
        ringY(e.clientY);
        gsap.to([dot, cursorRing], { autoAlpha: 1, duration: 0.25, overwrite: "auto" });
      };
      const onOver = (e) => {
        const target = e.target.closest(SELECTOR_INTERACTIVE);
        cursorRing.classList.toggle("is-hover", Boolean(target));
      };
      const onLeave = () => gsap.to([dot, cursorRing], { autoAlpha: 0, duration: 0.2 });
      const onDown = () => gsap.to(cursorRing, { scale: 0.82, duration: 0.2 });
      const onUp = () => gsap.to(cursorRing, { scale: 1, duration: 0.25 });

      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseover", onOver);
      document.addEventListener("mouseleave", onLeave);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      cleanups.push(() => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseover", onOver);
        document.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
      });
    }

    /* magnetic buttons */
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      gsap.utils.toArray("[data-magnetic]").forEach((el) => {
        const strength = 0.22;
        const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          xTo((e.clientX - (r.left + r.width / 2)) * strength);
          yTo((e.clientY - (r.top + r.height / 2)) * strength);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };
        el.addEventListener("mousemove", onMove);
        el.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }
  });

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);
  const refreshTimer = window.setTimeout(refresh, 1400);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refresh).catch(() => {});
  }

  return () => {
    window.removeEventListener("load", refresh);
    window.clearTimeout(refreshTimer);
    cleanups.forEach((fn) => fn());
    heroTimeline.tl.kill();
    ctx.revert();
  };
}

/* ---------------- Menu micro-interactions ---------------- */
export function animateMenuImage(el) {
  if (!el) return;
  gsap.killTweensOf(el);
  gsap.fromTo(
    el,
    { autoAlpha: 0.15, scale: 1.14, rotate: -2.5 },
    { autoAlpha: 1, scale: 1.02, rotate: 0, duration: 0.85, ease: "power3.out" }
  );
}

export function animateMenuDetails(root) {
  if (!root) return;
  const targets = root.querySelectorAll("[data-detail]");
  if (!targets.length) return;
  gsap.fromTo(
    targets,
    { y: 14, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.06, ease: "power2.out", overwrite: true }
  );
}

/* ---------------- Utilities ---------------- */
export function scrollToSection(id) {
  const el = document.getElementById(id.replace("#", ""));
  if (!el) return;
  const headerOffset = 84;
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function pulseCartBadge() {
  const badge = document.querySelector(".cart-badge");
  if (!badge) return;
  gsap.fromTo(
    badge,
    { scale: 0.4, rotate: -16 },
    { scale: 1, rotate: 0, duration: 0.5, ease: "back.out(2.4)" }
  );
}
