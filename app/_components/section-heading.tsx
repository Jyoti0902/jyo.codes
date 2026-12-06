import type { ReactNode } from "react";
import { Reveal } from "./reveal";

/**
 * Section intro: a quiet numbered eyebrow, then the human-readable heading.
 */
export function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <Reveal>
      <header className="relative max-w-3xl">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-9 right-0 hidden text-[7.5rem] font-semibold leading-none tracking-[-0.08em] text-ink/[0.035] select-none sm:block"
        >
          {index}
        </span>

        <div className="relative flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated/70 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-accent uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-accent-fill" />
            {index} — {label}
          </span>
          <span aria-hidden className="h-px flex-1 bg-line" />
        </div>

        <h2 className="relative mt-4 text-[clamp(1.45rem,3.6vw+0.55rem,2.9rem)] leading-[1.06] font-semibold tracking-[-0.045em] text-balance">
          {title}
        </h2>

        {description ? (
          <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {description}
          </p>
        ) : null}
      </header>
    </Reveal>
  );
}
