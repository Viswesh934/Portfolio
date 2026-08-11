import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  PERSONAL,
  HERO_STATS,
  SKILLS,
} from "@/config/portfolio.config";

const HeroSection = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % PERSONAL.taglines.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Create doubled skill list for seamless marquee
  const allSkills = [...SKILLS, ...SKILLS];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 xl:gap-20 items-center">

          {/* ── Left: Text Content ── */}
          <div>

            {/* Name */}
            <motion.h1
              className="font-display text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] mb-4 text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Hi, I'm
              <br />
              <span className="text-primary italic">{PERSONAL.name.split(" ")[0]}</span>
              <span className="text-muted-foreground font-display"> {PERSONAL.name.split(" ")[1]}</span>
            </motion.h1>

            {/* Rotating tagline */}
            <motion.div
              className="h-9 mb-6 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={phraseIndex}
                  className="font-mono text-lg text-muted-foreground"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {PERSONAL.taglines[phraseIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-base text-muted-foreground max-w-lg leading-relaxed mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              Full-stack engineer who builds enterprise platforms, open-source tools, and AI agents.
              I like hard problems and ship things end to end.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4 mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <Link to="/projects" className="brutal-btn">
                View Projects <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="brutal-btn-ghost">
                Let's talk
              </Link>
            </motion.div>
          </div>

          {/* ── Right: Stats Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div
              className="border-2 border-border bg-card p-0 overflow-hidden"
              style={{ boxShadow: "6px 6px 0px 0px var(--brutal-border)" }}
            >
              {/* Stats header */}
              <div className="px-6 py-4 border-b-2 border-border bg-secondary">
                <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  / by the numbers
                </p>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 divide-x-2 divide-y-2 divide-border">
                {HERO_STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="p-6 group"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.08 }}
                    whileHover={{ backgroundColor: "hsl(var(--secondary))" }}
                  >
                    <p className="font-display text-4xl font-black text-primary mb-1">
                      {stat.value}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                    {'note' in stat && stat.note && (
                      <p className="font-mono text-[10px] text-muted-foreground/60 mt-0.5">
                        {stat.note as string}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Current role */}
              <div className="px-6 py-5 border-t-2 border-border">
                <p className="font-mono text-xs text-muted-foreground mb-1">Currently</p>
                <p className="font-sans font-semibold text-sm text-foreground">
                  {PERSONAL.title}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Skills Marquee ── */}
      <div className="mt-16 border-y-2 border-border overflow-hidden bg-secondary/30">
        <div className="flex items-center gap-0">
          <div className="flex-shrink-0 px-6 py-3 border-r-2 border-border bg-primary">
            <p className="font-mono text-xs font-bold text-primary-foreground uppercase whitespace-nowrap">
              Tech Stack
            </p>
          </div>
          <div className="flex-1 overflow-hidden">
            <div
              className="flex gap-6 py-3 px-6"
              style={{
                animation: "marquee 40s linear infinite",
                width: "max-content",
              }}
            >
              {allSkills.map((skill, i) => (
                <span
                  key={i}
                  className="font-mono text-xs text-muted-foreground whitespace-nowrap hover:text-foreground transition-colors cursor-default"
                >
                  {skill.name}
                  <span className="ml-6 text-border">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
