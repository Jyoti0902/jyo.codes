"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Tilt } from "@/app/_components/tilt";
import { SplitText } from "@/app/_components/split-text";
import { useRabbit } from "@/app/_components/rabbit";
import { asset, site } from "@/lib/site";
import {
  pick,
  rabbitLines,
  type MomoExpression,
  type RabbitMood,
} from "@/lib/rabbit";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from "@/app/_components/icons";

const socials = [
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
] as const;

const showcaseProjects = site.projects;
const SLIDE_MS = 5200;

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const rabbit = useRabbit();
  const [shot, setShot] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = showcaseProjects.length;
  const activeProject = showcaseProjects[shot];
  const domain = activeProject.href
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
  const elapsedRef = useRef(0);
  const slideProgress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused || total < 2) return;
    if (typeof document !== "undefined" && document.hidden) return;

    // Clamp large frame gaps (e.g. tab switch) so the slide doesn't jump ahead.
    elapsedRef.current += Math.min(delta, 100);
    const ratio = Math.min(elapsedRef.current / SLIDE_MS, 1);
    slideProgress.set(ratio);

    if (elapsedRef.current >= SLIDE_MS) {
      elapsedRef.current = 0;
      slideProgress.set(0);
      setShot((value) => (value + 1) % total);
    }
  });

  function selectShot(index: number) {
    elapsedRef.current = 0;
    slideProgress.set(0);
    setShot((index + total) % total);
  }

  function hint(
    key: keyof typeof rabbitLines.hero,
    mood: RabbitMood = "curious",
    expression?: MomoExpression,
  ) {
    rabbit.say(pick(rabbitLines.hero[key]), {
      mood,
      expression,
      hold: 4200,
      source: "hover",
    });
  }

  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden
        className="aurora aurora-drift pointer-events-none absolute -top-44 right-[-12%] h-[520px] w-[520px] rounded-full opacity-70 blur-2xl sm:h-[660px] sm:w-[660px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-3 pt-6 pb-8 min-[360px]:px-4 sm:px-6 sm:pt-10 sm:pb-10 lg:pt-14 lg:pb-14">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
          <motion.div
            initial={reduceMotion ? "visible" : "hidden"}
            animate="visible"
            variants={container}
            className="min-w-0"
          >
            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-medium text-muted shadow-sm">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-fill opacity-65 motion-reduce:hidden" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                {site.hero.status}
              </span>

              <span className="inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.18em] text-faint uppercase">
                <span aria-hidden className="h-px w-5 bg-line-strong" />
                {site.hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="mt-5 max-w-[16ch] text-[clamp(1.7rem,4.2vw+0.6rem,4.15rem)] leading-[0.98] font-semibold tracking-[-0.05em] text-balance">
              <SplitText
                text={site.hero.headingLead}
                delay={0.12}
                className="block"
              />
              <SplitText
                text={site.hero.headingAccent}
                delay={0.34}
                className="mt-1 block"
                wordClassName="text-accent-gradient"
              />
            </h1>

            <motion.p
              variants={item}
              className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[15.5px]"
            >
              {site.hero.subheading}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              <a
                href="#work"
                onMouseEnter={() => hint("primary", "curious", "pointing")}
                onFocus={() => hint("primary", "curious", "pointing")}
                className="group inline-flex items-center gap-2 rounded-full bg-accent-fill px-5 py-2.5 text-[13px] font-medium text-accent-fill-ink shadow-sm transition hover:brightness-105"
              >
                {site.hero.primaryCta}
                <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                onMouseEnter={() => hint("secondary", "happy", "love")}
                onFocus={() => hint("secondary", "happy", "love")}
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {site.hero.secondaryCta}
                <ArrowUpRight className="size-3.5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={site.resume}
                download={site.resumeFilename}
                onMouseEnter={() => hint("resume", "idle", "reading")}
                onFocus={() => hint("resume", "idle", "reading")}
                className="inline-flex items-center gap-1.5 px-1.5 py-2.5 text-[12.5px] text-muted transition-colors hover:text-ink"
              >
                <Download className="size-3.5" />
                Résumé
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-4"
            >
              <div className="flex items-center gap-1.5">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={label}
                    onMouseEnter={() => hint("social", "happy", "wink_thumbs")}
                    onFocus={() => hint("social", "happy", "wink_thumbs")}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    <Icon className="size-3.5" />
                  </a>
                ))}
              </div>

              <span className="hidden h-4 w-px bg-line-strong sm:block" />

              <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
                <MapPin className="size-3.5 text-faint" />
                {site.location}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative min-w-0"
          >
            <div
              className="relative mx-auto max-w-xl md:max-w-none"
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              <Tilt
                max={4}
                hoverScale={1.006}
                className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_28px_72px_-44px_rgba(24,24,27,0.4)]"
              >
                <div className="flex items-center gap-2 border-b border-line bg-elevated/70 px-3 py-2 sm:px-3.5">
                  <span aria-hidden className="hidden gap-1 min-[300px]:flex">
                    <span className="size-1.5 rounded-full bg-danger/60" />
                    <span className="size-1.5 rounded-full bg-warn/60" />
                    <span className="size-1.5 rounded-full bg-accent-fill/70" />
                  </span>

                  <a
                    href={activeProject.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mx-auto inline-flex min-w-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[10px] text-faint transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <Globe className="size-2.5 shrink-0" />
                    <span className="truncate">{domain}</span>
                  </a>

                  <span className="inline-flex shrink-0 items-center gap-1 text-[9px] font-medium tracking-[0.12em] text-accent uppercase">
                    <span className="size-1.5 rounded-full bg-accent-fill" />
                    Live
                  </span>
                </div>

                <div
                  className="group/hero-shot relative aspect-[16/9] overflow-hidden bg-surface"
                  onMouseEnter={() => hint("shot", "curious", "peeking")}
                >
                  <motion.div
                    className="flex h-full w-full"
                    animate={{ x: `-${shot * 100}%` }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                    }
                  >
                    {showcaseProjects.map((project, index) => (
                      <div
                        key={project.slug}
                        className="relative h-full w-full shrink-0"
                      >
                        <Image
                          src={asset(project.images[0])}
                          alt={`${project.title} — ${project.category}`}
                          fill
                          sizes="(min-width: 1024px) 52vw, 100vw"
                          className="object-contain object-center"
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </div>
                    ))}
                  </motion.div>

                  {total > 1 ? (
                    <>
                      <button
                        type="button"
                        onClick={() => selectShot(shot - 1)}
                        aria-label="Previous project preview"
                        className="absolute top-1/2 left-2.5 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:border-accent/50 hover:text-accent sm:opacity-0 sm:group-hover/hero-shot:opacity-100 sm:focus-visible:opacity-100"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectShot(shot + 1)}
                        aria-label="Next project preview"
                        className="absolute top-1/2 right-2.5 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:border-accent/50 hover:text-accent sm:opacity-0 sm:group-hover/hero-shot:opacity-100 sm:focus-visible:opacity-100"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </>
                  ) : null}
                </div>

                <div className="flex gap-1 border-t border-line/70 bg-elevated/50 px-3.5 pt-2.5">
                  {showcaseProjects.map((project, index) => (
                    <button
                      key={project.slug}
                      type="button"
                      onClick={() => selectShot(index)}
                      aria-label={`Preview ${project.title}`}
                      aria-current={index === shot ? "true" : undefined}
                      className="relative h-1 flex-1 cursor-pointer overflow-hidden rounded-full bg-line"
                    >
                      {index === shot ? (
                        <motion.span
                          className="absolute inset-0 origin-left rounded-full bg-accent"
                          style={{
                            scaleX: reduceMotion ? 1 : slideProgress,
                          }}
                        />
                      ) : index < shot ? (
                        <span className="absolute inset-0 rounded-full bg-accent/45" />
                      ) : null}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 bg-elevated/50 px-3 py-2.5 sm:px-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-[10px] font-medium tracking-[0.16em] text-faint uppercase">
                      <span className="tabular-nums text-accent">
                        {String(shot + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                      <span aria-hidden className="text-line-strong">
                        ·
                      </span>
                      <span className="truncate">
                        {activeProject.category} · {activeProject.client}
                      </span>
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] font-semibold text-ink">
                      {activeProject.title}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectShot(shot - 1)}
                      aria-label="Previous project"
                      className="grid size-7 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-line-strong hover:text-ink"
                    >
                      <ChevronLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectShot(shot + 1)}
                      aria-label="Next project"
                      className="grid size-7 cursor-pointer place-items-center rounded-full border border-line bg-surface text-muted transition hover:border-line-strong hover:text-ink"
                    >
                      <ChevronRight className="size-3.5" />
                    </button>
                    <a
                      href="#work"
                      onMouseEnter={() => hint("primary", "excited")}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-accent-fill px-3 py-1.5 text-[11px] font-medium text-accent-fill-ink transition hover:brightness-105"
                    >
                      View work
                      <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </Tilt>
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#work"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="group mt-8 inline-flex items-center gap-3 text-[10.5px] font-medium tracking-[0.18em] text-faint uppercase transition-colors hover:text-ink"
        >
          <span className="grid size-8 place-items-center rounded-full border border-line bg-surface transition-colors group-hover:border-accent/50 group-hover:text-accent">
            <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          Scroll to explore
          <span aria-hidden className="scroll-line h-6 w-px bg-line-strong" />
        </motion.a>
      </div>
    </section>
  );
}
