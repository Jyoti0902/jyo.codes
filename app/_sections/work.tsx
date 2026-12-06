import { SectionHeading } from "@/app/_components/section-heading";
import { ProjectExplorer } from "@/app/_components/project-explorer";
import { site } from "@/lib/site";

export function Work() {
  return (
    <section
      id="work"
      data-rabbit-section="work"
      className="relative scroll-mt-16 border-t border-line bg-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          label="Selected work"
          title="Production products, shipped with care."
          description="Client platforms across healthcare, real estate, events and pharmacy — with ownership across interface, APIs and delivery. Pick a project to explore the live product."
        />

        <ProjectExplorer projects={site.projects} />
      </div>
    </section>
  );
}
