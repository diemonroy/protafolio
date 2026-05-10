import { useI18n } from "@/lib/i18n";
import { Mail, Linkedin, Phone } from "lucide-react";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer id="contact" className="pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="rounded-[2rem] glass p-10 md:p-16 text-center">
          <h2 className="text-h2 mb-3">
            {t.footer.title}{" "}
            <span className="text-gradient-brand">{t.footer.titleAccent}</span>
          </h2>
          <p className="text-secondary-dark text-body-lg max-w-xl mx-auto mb-10">{t.footer.sub}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="mailto:hola@valentinahernandez.com" className="inline-flex items-center gap-2 bg-gradient-brand text-white font-medium px-5 py-3 rounded-full hover:opacity-90 transition">
              <Mail size={18} /> {t.footer.email}
            </a>
            <a href="#" className="inline-flex items-center gap-2 glass px-5 py-3 rounded-full hover:bg-white/10 transition">
              <Linkedin size={18} /> {t.footer.linkedin}
            </a>
            <a href="tel:+0000000000" className="inline-flex items-center gap-2 glass px-5 py-3 rounded-full hover:bg-white/10 transition">
              <Phone size={18} /> {t.footer.phone}
            </a>
          </div>
        </div>
        <p className="text-secondary-dark text-body-sm text-center mt-10">
          © {new Date().getFullYear()} Valentina Hernández. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
