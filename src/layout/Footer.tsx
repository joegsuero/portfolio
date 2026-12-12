import TypewriterLogo from "@/components/TypewriterLogo";
import { Github, Linkedin, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { SOCIAL } from "@/data/data";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="py-12 border-t border-white/5 bg-slate-950/50 md:px-36">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-2xl font-bold tracking-tight">
              <TypewriterLogo />
            </div>
            <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
              {t('footer.description')}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="flex space-x-6">
              <a
                href={SOCIAL.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL.orcid}
                aria-label="ORCID"
                title="ORCID"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10"
              >
                <span className="flex w-5 h-5 items-center justify-center text-[11px] font-bold leading-none">iD</span>
              </a>
              <a
                href={`mailto:${SOCIAL.email}`}
                aria-label={t("contact.email")}
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/10"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <div className="text-gray-500 text-xs font-medium">
              &copy; {new Date().getFullYear()} {t('footer.copyright')}.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
