import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ExperienceItem } from "@/types/profile";

interface ExperienceAccordionProps {
  items: ExperienceItem[];
  labels: {
    responsibilities: string;
    achievements: string;
    tools: string;
    extra: string;
  };
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-soft-light mb-2">
        {title}
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-soft-light text-[15px] leading-relaxed">
        {items.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceAccordion({
  items,
  labels,
}: ExperienceAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <ul className="flex flex-col gap-3">
      {items.map((it, i) => {
        const isOpen = openIdx === i;
        return (
          <li
            key={i}
            className="card-light overflow-hidden"
            style={{ borderRadius: 20 }}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4 transition hover:bg-black/[0.02]"
              aria-expanded={isOpen}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-lg md:text-xl font-semibold">{it.role}</h4>
                  <span className="text-soft-light text-sm">{it.company}</span>
                </div>
                {it.period && (
                  <p className="text-xs uppercase tracking-[0.14em] text-soft-light mt-1">
                    {it.period}
                  </p>
                )}
              </div>
              <ChevronDown
                size={22}
                className="shrink-0 mt-1 transition-transform"
                style={{
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-6 flex flex-col gap-5">
                    {it.responsibilities && it.responsibilities.length > 0 && (
                      <Section
                        title={labels.responsibilities}
                        items={it.responsibilities}
                      />
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
