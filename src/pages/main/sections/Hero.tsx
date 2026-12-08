/* eslint-disable @typescript-eslint/no-explicit-any */
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { forwardRef, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { PROJECTS, TECH_STACK, YEARS_OF_EXPERIENCE } from "@/data/data";

const Hero = forwardRef((_props, ref: any) => {
  const { t } = useTranslation();
  const { scrollY } = useScroll();

  // Fade relative to the hero's own height: on phones the hero is taller than
  // the viewport, so a fixed pixel range would hide content still on screen.
  const heroHeight = useRef(900);
  useEffect(() => {
    const measure = () => {
      if (ref?.current) heroHeight.current = ref.current.offsetHeight;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [ref]);

  const stats = [
    { value: `${YEARS_OF_EXPERIENCE}+`, label: t("hero.statYears") },
    { value: String(PROJECTS.length), label: t("hero.statProjects") },
    { value: String(TECH_STACK.length), label: t("hero.statTech") },
  ];

  const heroOpacity = useTransform(scrollY, (y) => {
    const h = heroHeight.current;
    return Math.min(1, Math.max(0, 1 - (y - h * 0.45) / (h * 0.45)));
  });
  const heroY = useTransform(
    scrollY,
    (y) => -50 * Math.min(1, y / heroHeight.current),
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any, // custom ease-out-expo
      },
    },
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="min-h-[100svh] flex flex-col justify-center relative overflow-hidden pt-28 pb-20 xl:pt-20 md:pb-0 lg:px-48 md:px-36 px-6"
    >
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 z-10 grid xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] min-[1400px]:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] gap-12 xl:gap-10 min-[1400px]:gap-16 items-center"
      >
        <div className="max-w-4xl">
          <motion.img
            variants={itemVariants}
            src="/profile.webp"
            alt={t("about.photoAlt")}
            width={805}
            height={1080}
            decoding="async"
            className="xl:hidden mb-6 h-24 w-24 rounded-full object-cover object-top border border-white/10 ring-4 ring-blue-500/20 shadow-xl"
          />
            <motion.div
              variants={itemVariants}
              className="inline-block bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full mb-6 glass"
            >
              <h2 className="text-sm font-medium tracking-wider uppercase text-blue-400">
                {t('hero.role')}
              </h2>
            </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl xl:text-[clamp(3.75rem,5vw,5rem)] font-bold mb-8 xl:mb-6 leading-[1.1] tracking-tight"
          >
            <span className="block opacity-90">José Daniel</span>
            <span className="block text-gradient">García Suero</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-gray-400 mb-10 xl:mb-8 max-w-xl text-lg md:text-xl xl:text-lg 2xl:text-xl leading-relaxed"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 sm:gap-6">
            <button
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform active:scale-95"
            >
              {t('hero.exploreWork')}
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 bg-secondary text-secondary-foreground border border-white/5 rounded-xl font-semibold glass-dark hover:bg-white/5 transition-all outline-none"
            >
              {t('hero.getInTouch')}
            </button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-6 flex xl:hidden items-center gap-2 text-sm text-gray-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("hero.availability")}
          </motion.p>

          <motion.dl
            variants={itemVariants}
            className="mt-10 xl:mt-8 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl border-t border-white/10 pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-xs sm:text-sm text-gray-400 leading-snug">
                  {stat.label}
                </dt>
                <dd className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait (large screens; phones get the avatar above the name) */}
        <motion.div variants={itemVariants} className="hidden xl:flex justify-center">
          <div className="relative group w-full max-w-md">
            <div className="absolute -inset-12 bg-blue-600/15 blur-3xl rounded-full -z-20" aria-hidden />
            {/* Decorative frames */}
            <div className="absolute -inset-4 border border-blue-500/20 rounded-2xl -z-10 group-hover:scale-105 transition-transform duration-500" aria-hidden />
            <div className="absolute -inset-8 border border-white/5 rounded-2xl -z-10 group-hover:scale-110 transition-transform duration-700" aria-hidden />

            <div className="aspect-[4/5] bg-slate-900 rounded-2xl overflow-hidden relative shadow-2xl glass-dark">
              <img
                src="/profile.webp"
                alt={t("about.photoAlt")}
                width={805}
                height={1080}
                decoding="async"
                {...({ fetchpriority: "high" } as object) /* React 18 has no fetchPriority prop */}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              />
              {/* Tones down the light backdrop so it sits on the dark page */}
              <div className="absolute inset-0 bg-blue-950/30 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-500" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" aria-hidden />
            </div>

            <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-slate-900/90 backdrop-blur px-4 py-2 text-sm text-gray-200 shadow-xl">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t("hero.availability")}
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label={t("hero.scrollDown")}
      >
        <ChevronDown className="text-blue-400 w-8 h-8 opacity-50 hover:opacity-100 transition-opacity" />
      </motion.button>
    </section>
  );
});

export default Hero;
