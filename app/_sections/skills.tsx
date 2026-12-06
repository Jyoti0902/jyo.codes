import { SectionHeading } from "@/app/_components/section-heading";
import { RevealGroup, RevealItem } from "@/app/_components/reveal";
import { Hint } from "@/app/_components/hint";
import {
  Bot,
  Cloud,
  Code,
  Database,
  Server,
  TestTube,
} from "@/app/_components/icons";
import { rabbitLines, type MomoExpression } from "@/lib/rabbit";
import { site } from "@/lib/site";

const groups = [
  { Icon: Code },
  { Icon: Server },
  { Icon: Database },
  { Icon: Cloud },
  { Icon: TestTube },
  { Icon: Bot },
] as const;

const skillExpressions: Record<string, MomoExpression> = {
  frontend: "coding",
  backend: "coding",
  data: "thinking",
  cloud: "idea",
  quality: "thinking",
  ai: "idea",
};

const skillLines = rabbitLines.skillGroup as Record<string, readonly string[]>;

export function Skills() {
  return (
    <section
      id="skills"
      data-rabbit-section="skills"
      className="relative scroll-mt-16 border-t border-line bg-surface py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          label="Tech stack"
          title="The toolkit behind the work."
          description="Grouped the way I actually use it — frontend and languages, backend APIs, data, cloud delivery, testing, and AI-assisted dev tools."
        />

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.skills.map((group, index) => {
            const { Icon } = groups[index];

            return (
              <RevealItem key={group.key} className="h-full">
                <Hint
                  lines={skillLines[group.key] ?? rabbitLines.skillGroup.tools}
                  expression={skillExpressions[group.key] ?? "thinking"}
                  className="h-full"
                >
                  <div className="card card-hover group relative flex h-full min-w-0 flex-col overflow-hidden p-4 min-[360px]:p-5 sm:p-6">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="flex items-start justify-between gap-3">
                      <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-[11px] font-medium text-faint tabular-nums">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[15px] font-medium">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {group.caption}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-line bg-elevated px-2.5 py-1 text-[11px] text-muted transition-colors duration-300 hover:border-accent/40 hover:text-ink"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Hint>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
