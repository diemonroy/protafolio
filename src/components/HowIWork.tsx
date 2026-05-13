import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Compass, Sparkles, Layers } from "lucide-react";

const icons = [Compass, Sparkles, Layers];

export function HowIWork() {
  const { t } = useI18n();
  return (
    <section id="how" className="section-light py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">{t.how.eyebrow}</p>
          <h2 className="font-serif text-h2">{t.how.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.how.items.map((it: any, i: number) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="work-card"
              >
                <Icon
                  size={22}
                  strokeWidth={1.5}
                  style={{ color: "rgba(118,121,238,0.9)", marginBottom: 20 }}
                />
                <h3 style={{ fontSize: 18, fontWeight: 600, color: "#0D0515", marginBottom: 10 }}>
                  {it.title}
                </h3>
                <p style={{ fontSize: 15.5, lineHeight: 1.7, color: "rgba(0,0,0,0.68)" }}>
                  {it.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
