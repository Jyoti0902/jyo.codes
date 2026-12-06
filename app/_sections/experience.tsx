import { SectionHeading } from "@/app/_components/section-heading";
import { Reveal } from "@/app/_components/reveal";
import { Hint } from "@/app/_components/hint";
import { CountUp } from "@/app/_components/count-up";
import {
  Check,
  Download,
  GraduationCap,
  MapPin,
} from "@/app/_components/icons";
import { rabbitLines } from "@/lib/rabbit";
import { site } from "@/lib/site";

export function Experience() {
  const { experience } = site;
  const numbers = site.stats.slice(0, 2);

  return (
    <section
      id="experience"
      data-rabbit-section="experience"
      className="relative scroll-mt-16 border-t border-line bg-canvas py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          label="Experience"
          title="Where the production work happens."
          description="Real applications, real users — with ownership across front-end systems, secure APIs and deployment."
        />

        <Reveal className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface/60 p-4 md:flex-row md:items-center md:gap-5">
            <div className="flex items-center gap-3">
              <span className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-fill opacity-60 motion-reduce:hidden" />
                <span className="relative size-2.5 rounded-full bg-accent" />
              </span>
              <div>
                <p className="text-[11.5px] font-medium text-ink">
                  Jun 2024 — Present
                </p>
                <p className="mt-0.5 text-[10.5px] text-faint">
                  Software Engineer · Sensation Software Solutions
                </p>
              </div>
            </div>

            <span aria-hidden className="hidden h-px flex-1 bg-line md:block" />

            <div className="flex items-center gap-3">
              <span className="size-2.5 shrink-0 rounded-full border border-line-strong bg-surface" />
              <div>
                <p className="text-[11.5px] font-medium text-muted">
                  Jan 2024 — Jun 2024
                </p>
                <p className="mt-0.5 text-[10.5px] text-faint">
                  Software Engineer Intern
                </p>
              </div>
            </div>

            <a
              href={site.resume}
              download={site.resumeFilename}
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 py-2 text-[11.5px] font-medium text-muted transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Download className="size-3.5" />
              Résumé
            </a>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <Reveal className="min-w-0">
            <Hint
              lines={rabbitLines.experience.role}
              expression="celebrate"
              className="h-full"
            >
              <div className="card relative h-full overflow-hidden p-4 min-[360px]:p-6 sm:p-8">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-fill via-accent-fill/60 to-transparent"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                      Current role
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em]">
                      {experience.role}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {experience.company}
                    </p>
                  </div>

                  <span className="rounded-full border border-line bg-elevated px-3 py-1 text-[11px] font-medium text-muted">
                    {experience.type}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-faint">
                  <span>{experience.period}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" />
                    {experience.location}
                  </span>
                </div>

                <p className="mt-5 text-[14px] leading-relaxed text-muted">
                  {experience.summary}
                </p>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    Impact
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {experience.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Hint>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-6">
            <Reveal delay={0.05}>
              <Hint lines={rabbitLines.experience.toolkit} expression="coding">
                <div className="card p-4 min-[360px]:p-6">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    Toolkit in use
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {experience.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Hint>
            </Reveal>

            <Reveal delay={0.1}>
              <Hint
                lines={rabbitLines.experience.numbers}
                expression="double_thumbs"
              >
                <div className="card p-4 min-[360px]:p-6">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    By the numbers
                  </p>
                  <div className="mt-4 grid gap-5">
                    {numbers.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-3xl font-semibold tracking-[-0.04em] tabular-nums">
                          <CountUp
                            value={stat.value}
                            decimals={stat.decimals}
                            suffix={stat.suffix}
                            unit={stat.unit}
                          />
                        </p>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Hint>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-6">
          <Hint
            lines={rabbitLines.experience.internship}
            expression="coffee"
            className="h-full"
          >
            <div className="card p-4 min-[360px]:p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    Earlier role
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">
                    {experience.internship.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {experience.company}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-faint">
                    <MapPin className="size-3.5" />
                    {experience.internship.location}
                  </span>
                  <span className="rounded-full border border-line bg-elevated px-3 py-1 text-[11px] font-medium text-muted">
                    {experience.internship.period}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-muted">
                {experience.internship.summary}
              </p>

              <ul className="mt-4 space-y-2.5">
                {experience.internship.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {experience.internship.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Hint>
        </Reveal>

        <Reveal className="mt-14">
          <div className="flex items-center gap-3">
            <GraduationCap className="size-4 text-accent" />
            <h3 className="text-sm font-medium">Education</h3>
            <span aria-hidden className="h-px flex-1 bg-line" />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {site.education.map((entry) => (
              <Hint
                key={entry.degree}
                lines={rabbitLines.experience.education}
                expression="reading"
                className="h-full"
              >
                <div className="card card-hover h-full p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] font-medium tracking-[0.16em] text-faint uppercase">
                      {entry.period}
                    </p>
                    {entry.grade ? (
                      <span className="rounded-full border border-line bg-elevated px-2 py-0.5 text-[10px] font-medium text-muted">
                        {entry.grade}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-[14.5px] font-medium">
                    {entry.degree}
                  </p>
                  <p className="mt-1 text-[12.5px] text-muted">
                    {entry.school}
                  </p>
                </div>
              </Hint>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
