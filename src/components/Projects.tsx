import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { PortfolioService } from "@/services/portfolioService";
import { ProjectCard } from "./features/projects/ProjectCard";
import { ProjectModal } from "./features/projects/ProjectModal";

import coverSuperapp from "@/assets/cover-superapp.png";
import coverAthena from "@/assets/cover-athena.jpeg";
import coverDrimtim from "@/assets/cover-drimtim.png";
import coverCubo from "@/assets/cover-cubo.png";

const covers: Record<string, string> = {
  superapp: coverSuperapp,
  athena: coverAthena,
  drimtim: coverDrimtim,
  cubo: coverCubo,
};

const spans = ["md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-3"];

export function Projects() {
  const { lang } = useI18n();
  const projectsData = PortfolioService.getProjects(lang);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const selectedProject = openIndex !== null ? projectsData.items[openIndex] : null;

  return (
    <section id="projects" className="section-dark section-pad">
      <div className="panel-light mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">
            {projectsData.eyebrow}
          </p>
          <h2 className="font-serif text-h2 mb-4">{projectsData.title}</h2>
          <p className="text-soft-light text-body-lg">{projectsData.desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 auto-rows-fr">
          {projectsData.items.map((project, i) => (
            <ProjectCard
              key={project.key}
              project={project}
              coverUrl={covers[project.key]}
              index={i}
              moreLabel={projectsData.more}
              spanClass={spans[i] ?? "md:col-span-2"}
              onClick={() => setOpenIndex(i)}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        coverUrl={selectedProject ? covers[selectedProject.key] : undefined}
        labels={projectsData.overlay}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}
