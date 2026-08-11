import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import ProjectCard from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { PROJECTS, NPM_PACKAGES, ProjectCategory } from "@/config/portfolio.config";

type FilterId = "all" | ProjectCategory;

const categories: { id: FilterId; name: string }[] = [
  { id: "all", name: "All" },
  { id: "enterprise", name: "Enterprise" },
  { id: "oss", name: "Open Source" },
  { id: "web", name: "Web Dev" },
  { id: "ai", name: "AI / ML" },
];

const Projects = () => {
  const [filter, setFilter] = useState<FilterId>("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesFilter = filter === "all" || p.category === filter;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      q === "" ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  return (
    <Layout>
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <p className="section-label">Portfolio</p>
            <h1 className="font-display text-5xl md:text-6xl font-black text-foreground">
              All Projects
            </h1>
          </motion.div>

          {/* Filters + Search */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-10 p-4 border-2 border-border bg-card"
            style={{ boxShadow: "4px 4px 0px 0px var(--brutal-border)" }}
          >
            {/* Category filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 font-mono text-xs font-bold border-2 border-border transition-all ${
                    filter === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-muted"
                  }`}
                  style={
                    filter === cat.id
                      ? { boxShadow: "2px 2px 0px 0px var(--brutal-border)" }
                      : {}
                  }
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                className="brutal-input pl-10"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </motion.div>

          {/* Results count */}
          <motion.p
            layout
            className="font-mono text-xs text-muted-foreground mb-6"
          >
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </motion.p>

          {/* Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
              {filteredProjects.map((project, i) => (
                <ProjectCard key={project.id} {...project} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 border-2 border-border bg-secondary mb-20"
              style={{ boxShadow: "4px 4px 0px 0px var(--brutal-border)" }}
            >
              <p className="font-display text-2xl font-bold mb-4">No results found</p>
              <p className="text-muted-foreground text-sm mb-6">
                Try adjusting the filter or search term.
              </p>
              <button
                onClick={() => { setFilter("all"); setSearchTerm(""); }}
                className="brutal-btn"
              >
                Clear Filters
              </button>
            </motion.div>
          )}

          {/* ── Published NPM Packages Section ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="border-t-2 border-border pt-16"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="section-label">Developer Tooling</p>
                <h2 className="font-display text-3xl font-black">
                  Published npm Packages
                </h2>
              </div>
              <a
                href="https://www.npmjs.com/~sigireddyviswesh"
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn-ghost text-xs hidden sm:inline-flex"
              >
                npm Profile ↗
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {NPM_PACKAGES.map((pkg) => (
                <a
                  key={pkg.name}
                  href={pkg.npmUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-card p-5 block group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold text-sm text-primary group-hover:underline">
                      {pkg.name}
                    </span>
                    <span className="font-mono text-[10px] border border-border px-1.5 py-0.5 bg-secondary">
                      npm
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pkg.description}
                  </p>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Projects;