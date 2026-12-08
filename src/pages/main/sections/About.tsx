/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion } from "framer-motion";
import { forwardRef } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  Code2,
  Globe,
  Languages,
  Smartphone,
  Sparkles,
} from "lucide-react";

const HIGHLIGHT_ICONS = [Building2, Code2, Smartphone];
const FACT_ICONS = [Briefcase, Globe, Clock, Languages, Sparkles];

const About = forwardRef((_props, ref: any) => {
  const { t } = useTranslation();
  const highlights = t("about.highlights", { returnObjects: true }) as {
    title: string;
    text: string;
  }[];
  const facts = t("about.facts.items", { returnObjects: true }) as {
    label: string;
    value: string;
  }[];

  return (
    <section id="about" ref={ref} className="py-32 relative px-6 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start"
          >
            <div className="flex-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="inline-block bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full mb-6 glass"
              >
                <h2 className="text-sm font-medium tracking-wider uppercase text-blue-400">{t('about.title')}</h2>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold mb-8 leading-tight"
              >
                {t("about.headingStart")}{" "}
                <span className="text-gradient">{t("about.headingHighlight")}</span>
              </motion.h3>

              <div className="space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-gray-400 text-lg leading-relaxed"
                >
                  {t('about.paragraph1')}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="text-gray-400 text-lg leading-relaxed"
                >
                  {t('about.paragraph2')}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="text-gray-400 text-lg leading-relaxed"
                >
                  {t('about.paragraph3')}
                </motion.p>
              </div>

              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                viewport={{ once: true }}
                className="mt-10 grid sm:grid-cols-3 gap-3"
              >
                {highlights.map((item, i) => {
                  const Icon = HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length];
                  return (
                    <li
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <Icon className="w-5 h-5 text-blue-400 mb-3" aria-hidden="true" />
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="text-sm text-gray-400 leading-snug mt-1">{item.text}</p>
                    </li>
                  );
                })}
              </motion.ul>
            </div>

            {/* At a glance: what a recruiter needs before reaching out */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="w-full lg:max-w-sm lg:sticky lg:top-28 rounded-2xl border border-white/10 bg-white/[0.03] p-6 glass-dark"
            >
              <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
                {t("about.facts.title")}
              </p>
              <dl className="mt-5 space-y-4">
                {facts.map((fact, i) => {
                  const Icon = FACT_ICONS[i % FACT_ICONS.length];
                  const isAvailability = i === facts.length - 1;
                  return (
                    <div key={fact.label} className="flex gap-3">
                      <Icon className="w-4 h-4 mt-0.5 shrink-0 text-blue-400" aria-hidden="true" />
                      <div>
                        <dt className="text-xs text-gray-500">{fact.label}</dt>
                        <dd className="mt-0.5 flex items-center gap-2 text-sm font-medium text-gray-200">
                          {isAvailability && (
                            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                          )}
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
              <button
                type="button"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-lg shadow-blue-500/20 transition-transform hover:scale-[1.02] active:scale-95"
              >
                {t("about.facts.cta")}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            </motion.aside>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default About;
