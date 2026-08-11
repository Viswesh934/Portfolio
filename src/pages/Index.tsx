import { useEffect } from "react";
import Layout from "@/components/Layout";
import HeroSection from "@/components/HeroSection";
import ProjectCard from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Globe, Bot, Package } from "lucide-react";
import { Link } from "react-router-dom";
import {
  PROJECTS,
  FEATURED_PROJECT_IDS,
  PERSONAL,
  CONTACT_INFO,
} from "@/config/portfolio.config";

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProjects = PROJECTS.filter((p) =>
    FEATURED_PROJECT_IDS.includes(p.id)
  );

  return (
    <Layout>
      <HeroSection />

      {/* ── Featured Projects ── */}
      <section className="py-20" id="featured-projects">
        <div className="container mx-auto px-4">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
          >
            <div>
              <p className="section-label">Selected Work</p>
              <h2 className="font-display text-4xl md:text-5xl font-black text-foreground">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="brutal-btn-ghost self-start sm:self-auto whitespace-nowrap"
            >
              All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} {...project} index={i} />
            ))}
          </div>
        </div>
      </section>


      {/* ── About Snapshot ── */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="section-label">About</p>
              <h2 className="font-display text-4xl md:text-5xl font-black mb-6">
                Who is Viswesh?
              </h2>
              {PERSONAL.bio.slice(0, 2).map((para, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Expertise Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {[
                {
                  icon: Building2,
                  title: "Enterprise Systems",
                  desc: "HRMS, ERP, RBAC — Fastify + PostgreSQL + AWS Lambda.",
                },
                {
                  icon: Globe,
                  title: "Full Stack",
                  desc: "React, Fastify, FastAPI, Go — front to back.",
                },
                {
                  icon: Package,
                  title: "Open Source",
                  desc: "npm libs & Go engines — Click-Rem, Gotei, TrafficJS, CROOT.",
                },
                {
                  icon: Bot,
                  title: "AI Agents",
                  desc: "Automated workflows, Gemini AI, and custom task runners.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  className="brutal-card p-5"
                  whileHover={{ x: -2, y: -2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div
                    className="w-10 h-10 border-2 border-border bg-primary flex items-center justify-center mb-4"
                    style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
                  >
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-base mb-2">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t-2 border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="section-label mx-auto">Get in touch</p>
            <h2 className="font-display text-4xl md:text-5xl font-black mb-6 max-w-2xl mx-auto">
              Let's build something worth building.
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-10">
              {CONTACT_INFO.callToAction}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="brutal-btn">
                Let's talk <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/projects" className="brutal-btn-ghost">
                See my work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
