import { SectionHeading } from "@/app/_components/section-heading";
import { Reveal } from "@/app/_components/reveal";
import { Hint } from "@/app/_components/hint";
import { Check } from "@/app/_components/icons";
import { rabbitLines } from "@/lib/rabbit";
import { site } from "@/lib/site";

const facts = [
  ["Role", site.role],
  ["Location", site.location],
  ["Company", "Sensation Software Solutions"],
  ["Markets", "India · Australia · US · Angola"],
  ["Focus", "React · Node.js · Express.js"],
  ["Status", "Open to full-time roles"],
] as const;

export function About() {
  return (
    <section
      id="about"
      data-rabbit-section="about"
      className="relative scroll-mt-16 border-t border-line bg-canvas py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          label="About"
          title="Clear interfaces, reliable data flows, code that stays easy to change."
          description="The short version of how I work — and what I care about when a product goes live."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-8">
          <Reveal className="min-w-0">
            <Hint
              lines={rabbitLines.about.story}
              expression="coffee"
              className="h-full"
            >
              <div className="card card-glow relative h-full overflow-hidden p-4 min-[360px]:p-6 sm:p-8">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-5 right-4 text-[7rem] leading-none font-semibold text-ink/[0.03] select-none"
                >
                  “
                </span>

                <p className="relative text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                  A little context
                </p>

                <div className="relative mt-5 space-y-4">
                  {site.about.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={
                        index === 0
                          ? "text-[15.5px] leading-relaxed text-ink sm:text-base"
                          : "text-[13.5px] leading-relaxed text-muted sm:text-sm"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="relative mt-7 flex flex-wrap gap-2 border-t border-line pt-5">
                  {site.focus.map((focus) => (
                    <span
                      key={focus}
                      className="rounded-full border border-line bg-elevated px-3 py-1 text-[11.5px] text-muted"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </Hint>
          </Reveal>

          <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:flex lg:flex-col">
            <Reveal delay={0.05} className="h-full">
              <Hint
                lines={rabbitLines.about.glance}
                expression="thinking"
                className="h-full"
              >
                <div className="card h-full p-4 min-[360px]:p-6">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    At a glance
                  </p>

                  <dl className="mt-4 space-y-3">
                    {facts.map(([key, value]) => (
                      <div
                        key={key}
                        className="flex flex-col gap-0.5 border-b border-line pb-3 last:border-b-0 last:pb-0 min-[340px]:flex-row min-[340px]:items-start min-[340px]:justify-between min-[340px]:gap-4"
                      >
                        <dt className="text-[11.5px] text-faint">{key}</dt>
                        <dd className="text-[12.5px] font-medium text-ink min-[340px]:text-right">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Hint>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <Hint
                lines={rabbitLines.about.strengths}
                expression="wink_thumbs"
                className="h-full"
              >
                <div className="card h-full p-4 min-[360px]:p-6">
                  <p className="text-[10px] font-medium tracking-[0.18em] text-faint uppercase">
                    Strengths
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {site.strengths.map((strength) => (
                      <li
                        key={strength}
                        className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-muted"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
              </Hint>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
