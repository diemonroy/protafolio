import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Compass, Sparkles, Layers } from "lucide-react";

const icons = [Compass, Sparkles, Layers];

export function HowIWork() {
  const { t } = useI18n();
  return (
    <section id="how" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-secondary-dark text-body-sm uppercase tracking-[0.2em] mb-4">{t.how.eyebrow}</p>
          <h2 className="text-h2">{t.how.title}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {t.how.items.map((it: any, i: number) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="rounded-3xl p-8 glass hover:bg-white/[0.08] transition"
              >
                <div className="w-11 h-11 rounded-full bg-gradient-brand flex items-center justify-center mb-6">
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-serif italic text-2xl mb-3">{it.title}</h3>
                <p className="text-secondary-dark">{it.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
