import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/types/project";

interface ProjectCardProps {
  project: ProjectItem;
  coverUrl: string;
  index: number;
  moreLabel: string;
  spanClass: string;
  onClick: () => void;
}

export function ProjectCard({
  project,
  coverUrl,
  index,
  moreLabel,
  spanClass,
  onClick,
}: ProjectCardProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group text-left card-project overflow-hidden flex flex-col h-full transition hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(118,121,238,0.16)] ${spanClass}`}
      style={{
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        border: "1px solid #E2E2E2",
      }}
    >
      {/* Top cover image */}
      <div className="w-full overflow-hidden aspect-[16/10]">
        <img
          src={coverUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* White bottom */}
      <div className="bg-white p-7 md:p-8 flex flex-col gap-4 flex-1">
        <div className="flex flex-wrap gap-2">
          {project.cat.split("·").map((tag, k) => (
            <span
              key={k}
              className="text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full"
              style={{ background: "rgba(118,121,238,0.10)", color: "#4B4CB8" }}
            >
              {tag.trim()}
            </span>
          ))}
        </div>
        <h3 className="text-2xl md:text-[28px] font-semibold leading-tight">
          {project.title}
        </h3>
        <p className="text-soft-light text-body-lg">{project.desc}</p>
        <span className="inline-flex items-center gap-1 mt-auto text-sm font-medium text-gradient-brand">
          {moreLabel} <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.button>
  );
}
