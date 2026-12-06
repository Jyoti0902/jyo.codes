"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import type { Project } from "@/lib/site";
import { asset } from "@/lib/site";
import { pick, rabbitLines } from "@/lib/rabbit";
import { Tilt } from "./tilt";
import { useRabbit } from "./rabbit";
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe } from "./icons";

const projectLines = rabbitLines.project as Record<string, readonly string[]>;
const ROTATE_MS = 7200;

function ShotFrame({ project }: { project: Project }) {
  const images = project.images;
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const rabbit = useRabbit();
  const touchStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const count: number = images.length;
  const domain = project.href.replace(/^https?:\/\//, "").replace(/\/$/, "");

  function step(delta: number) {
    if (count < 2) return;
    setIndex((value) => (value + delta + count) % count);
  }

  function goTo(next: number) {
    setIndex(next);
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    touchStart.current = event.touches[0]?.clientX ?? null;
    suppressClick.current = false;
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;

    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const delta = end - touchStart.current;

    if (Math.abs(delta) > 45) {
      step(delta < 0 ? 1 : -1);
      suppressClick.current = true;
    }

    touchStart.current = null;
  }

  function onCarouselKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  }

  return (
    <figure
      aria-label={`${project.title} screenshots`}
      onKeyDown={onCarouselKeyDown}
      className="group/shot flex h-full min-w-0 flex-col justify-between border-b border-line bg-elevated/45 p-2.5 min-[360px]:p-3 sm:p-4 md:border-r md:border-b-0 lg:p-5"
      onMouseEnter={() =>
        rabbit.say(pick(rabbitLines.shot), {
          mood: "curious",
          expression: "peeking",
          hold: 4400,
          source: "hover",
        })
      }
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <Tilt
        max={2}
        hoverScale={1}
        className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-line bg-surface shadow-[0_16px_40px_-28px_rgba(24,24,27,0.35)] md:max-w-none"
      >
        <div className="flex items-center gap-2 border-b border-line bg-elevated/70 px-3 py-2">
          <span aria-hidden className="flex gap-1">
            <span className="size-1.5 rounded-full bg-danger/60" />
            <span className="size-1.5 rounded-full bg-warn/60" />
            <span className="size-1.5 rounded-full bg-accent-fill/70" />
          </span>

          <a
            href={project.href}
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

        <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
          <motion.div
            className="flex h-full w-full"
            animate={{ x: `-${index * 100}%` }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
            }
          >
            {images.map((src, i) => (
              <div key={src} className="relative h-full w-full shrink-0">
                <Image
                  src={asset(src)}
                  alt={`${project.title} interface screenshot ${i + 1}`}
                  fill
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="object-contain object-center"
                  loading="eager"
                />
              </div>
            ))}
          </motion.div>

          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} — open live site`}
            onClick={(event) => {
              if (!suppressClick.current) return;
              event.preventDefault();
              suppressClick.current = false;
            }}
            className="absolute inset-0 z-10"
          />

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(-1);
                }}
                aria-label={`Previous ${project.title} screenshot`}
                className="absolute top-1/2 left-2.5 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:border-accent/50 hover:text-accent sm:opacity-0 sm:group-hover/shot:opacity-100 sm:focus-visible:opacity-100"
              >
                <ChevronLeft className="size-4" />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  step(1);
                }}
                aria-label={`Next ${project.title} screenshot`}
                className="absolute top-1/2 right-2.5 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:border-accent/50 hover:text-accent sm:opacity-0 sm:group-hover/shot:opacity-100 sm:focus-visible:opacity-100"
              >
                <ChevronRight className="size-4" />
              </button>
            </>
          ) : null}
        </div>
      </Tilt>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 px-0.5">
        <div className="flex items-center gap-1.5">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${project.title} screenshot ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-8 w-14 cursor-pointer overflow-hidden rounded-lg border bg-surface transition-all ${
                i === index
                  ? "border-accent-fill opacity-100 shadow-xs ring-2 ring-accent-fill/20"
                  : "border-line opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={asset(src)}
                alt=""
                fill
                sizes="56px"
                className="object-contain object-center"
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {count > 1 ? (
            <div className="flex items-center gap-1 rounded-full border border-line bg-surface px-1.5 py-1 shadow-2xs">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={`Previous ${project.title} screenshot`}
                className="grid size-5 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-elevated hover:text-ink"
              >
                <ChevronLeft className="size-3" />
              </button>

              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show screenshot ${i + 1} of ${count}`}
                  aria-current={i === index ? "true" : undefined}
                  className={`h-1.5 cursor-pointer rounded-full transition-all ${
                    i === index
                      ? "w-4 bg-accent-fill"
                      : "w-1.5 bg-line-strong hover:bg-muted"
                  }`}
                />
              ))}

              <button
                type="button"
                onClick={() => step(1)}
                aria-label={`Next ${project.title} screenshot`}
                className="grid size-5 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-elevated hover:text-ink"
              >
                <ChevronRight className="size-3" />
              </button>
            </div>
          ) : null}

          <span className="text-[10px] font-medium text-faint tabular-nums">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>
    </figure>
  );
}

function Detail({ project }: { project: Project }) {
  return (
    <div className="relative flex h-full min-w-0 flex-col justify-between p-4 min-[360px]:p-5 sm:p-6 lg:p-7">
      <div className="relative">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-3 right-0 text-[5.5rem] font-semibold leading-none tracking-[-0.08em] text-ink/[0.035] select-none"
        >
          {project.index}
        </span>

        <p className="relative flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] font-medium tracking-[0.16em] text-accent uppercase">
          <span>{project.category}</span>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span className="text-faint">{project.client}</span>
        </p>

        <h3 className="relative mt-1.5 max-w-[22ch] text-[clamp(1.2rem,4.5vw,1.5rem)] font-semibold tracking-[-0.035em] text-balance">
          {project.title}
        </h3>

        <p className="relative mt-2.5 text-[13px] leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="relative mt-3.5 flex flex-wrap items-center gap-2">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-elevated px-2.5 py-1 text-[10.5px] font-medium text-muted">
            <span aria-hidden className="size-1.5 rounded-full bg-accent-fill" />
            {project.ownership}
          </p>
          {"status" in project && project.status ? (
            <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-[10.5px] font-medium text-accent">
              {project.status}
            </p>
          ) : null}
        </div>

        <div className="mt-4 border-t border-line pt-4">
          <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
            What I built
          </p>
          <ul className="mt-2.5 space-y-2">
            {project.contribution.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted"
              >
                <span
                  aria-hidden
                  className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent-fill"
                />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-line bg-elevated px-2.5 py-0.5 text-[11px] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-fill px-4 py-2 text-[12px] font-medium text-accent-fill-ink transition hover:brightness-105"
        >
          Visit live site
          <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  );
}

export function ProjectExplorer({
  projects,
}: {
  projects: readonly Project[];
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const rabbit = useRabbit();
  const project = projects[active];
  const elapsedRef = useRef(0);
  const tabProgress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused || !inView || projects.length < 2) return;
    if (typeof document !== "undefined" && document.hidden) return;

    elapsedRef.current += Math.min(delta, 100);
    tabProgress.set(Math.min(elapsedRef.current / ROTATE_MS, 1));

    if (elapsedRef.current >= ROTATE_MS) {
      elapsedRef.current = 0;
      tabProgress.set(0);
      setActive((value) => (value + 1) % projects.length);
    }
  });

  function hintProject(slug: string) {
    const lines = projectLines[slug];
    if (!lines) return;
    rabbit.say(pick(lines), {
      mood: "curious",
      expression: "pointing",
      hold: 4000,
      source: "hover",
    });
  }

  function activate(index: number) {
    elapsedRef.current = 0;
    tabProgress.set(0);
    setActive(index);
  }

  function select(index: number) {
    const next = (index + projects.length) % projects.length;
    activate(next);
    tabRefs.current[next]?.focus();
  }

  function onTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      select(index + 1);
      return;
    }

    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(index - 1);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      select(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      select(projects.length - 1);
    }
  }

  return (
    <div
      ref={wrapperRef}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="mt-8"
    >
      <div className="flex items-end justify-between gap-3">
        <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
          Projects{" "}
          <span className="ml-1 text-faint/60">
            / {String(projects.length).padStart(2, "0")}
          </span>
        </p>
        <p className="hidden text-[10.5px] text-faint sm:block">
          Slides advance automatically · hover to pause
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Projects"
        className="mt-3 grid grid-cols-1 gap-1.5 rounded-2xl border border-line bg-elevated/60 p-1.5 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
      >
        {projects.map((entry, index) => {
          const selected = index === active;

          return (
            <button
              key={entry.slug}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${entry.slug}`}
              aria-selected={selected}
              aria-controls="project-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => activate(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              onMouseEnter={() => hintProject(entry.slug)}
              onFocus={() => hintProject(entry.slug)}
              className={`group relative flex max-w-full min-w-0 cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors duration-200 lg:gap-2.5 lg:px-3 ${
                selected ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="project-tab-active"
                  className="absolute inset-0 rounded-xl border border-line bg-surface shadow-xs"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                />
              ) : null}

              <span
                className={`relative z-10 grid size-6 shrink-0 place-items-center rounded-lg border text-[9.5px] font-medium transition-colors ${
                  selected
                    ? "border-accent-fill bg-accent-fill text-accent-fill-ink"
                    : "border-line bg-surface text-faint"
                }`}
              >
                {entry.index}
              </span>

              <span className="relative z-10 min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-medium">
                  {entry.title}
                </span>
                <span className="mt-0.5 block truncate text-[10px] text-faint">
                  {entry.category}
                </span>
              </span>

              {selected ? (
                <span
                  aria-hidden
                  className="absolute inset-x-3 bottom-0.5 z-10 h-[2px] overflow-hidden rounded-full bg-line/70"
                >
                  <motion.span
                    className="block h-full origin-left rounded-full bg-accent"
                    style={{ scaleX: reduceMotion ? 1 : tabProgress }}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <div
        id="project-panel"
        role="tabpanel"
        aria-labelledby={`tab-${project.slug}`}
        className="card mt-3 overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.slug}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
            }
            className="grid md:grid-cols-[1.08fr_0.92fr] md:items-stretch lg:grid-cols-[1.16fr_0.84fr]"
          >
            <ShotFrame project={project} />
            <Detail project={project} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
