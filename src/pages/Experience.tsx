import { useEffect } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/config/portfolio.config";
import { Link } from "react-router-dom";

const Experience = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <p className="section-label">Career</p>
            <h1 className="font-display text-5xl md:text-6xl font-black text-foreground">
              Experience
            </h1>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-0">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="grid grid-cols-[64px_1fr] gap-0"
              >
                {/* Left column: number + line */}
                <div className="flex flex-col items-center">
                  <div className="issue-badge">
                    {String(exp.id).padStart(2, "0")}
                  </div>
                  {i < EXPERIENCES.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border my-2 min-h-[2rem]" />
                  )}
                </div>

                {/* Right column: content */}
                <div className={`pb-12 ${i === 0 ? "pt-0" : ""}`}>
                  <div
                    className="border-2 border-border bg-card p-6 ml-4"
                    style={{ boxShadow: "4px 4px 0px 0px var(--brutal-border)" }}
                  >
                    {/* Role + duration */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        {exp.type === "work" ? (
                          <Briefcase className="w-4 h-4 text-primary flex-shrink-0" />
                        ) : (
                          <GraduationCap className="w-4 h-4 text-primary flex-shrink-0" />
                        )}
                        <h2 className="font-display text-xl font-bold text-foreground">
                          {exp.role}
                        </h2>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap border border-border px-2 py-1 self-start">
                        {exp.duration}
                      </span>
                    </div>

                    {/* Company */}
                    <p className="font-sans font-semibold text-sm text-foreground mb-1">
                      {exp.company}
                    </p>

                    {/* Stack */}
                    <p className="font-mono text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                      {exp.stack}
                    </p>

                    {/* Points */}
                    <ul className="space-y-2">
                      {exp.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary font-mono text-xs mt-0.5 flex-shrink-0">
                            →
                          </span>
                          <span className="text-sm text-muted-foreground leading-relaxed">
                            {point}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Experience;
