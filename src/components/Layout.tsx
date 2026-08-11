import { ReactNode } from "react";
import Navbar from "./Navbar";
import { motion } from "framer-motion";
import { Github, Linkedin, Youtube, Mail, ArrowUpRight } from "lucide-react";
import { PERSONAL, SOCIAL_LINKS } from "@/config/portfolio.config";

interface LayoutProps {
  children: ReactNode;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col">
      {/* z-10 keeps content above body::before texture overlay */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="border-t-2 border-border mt-16">
          <div className="container mx-auto px-4 py-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 bg-primary border-2 border-border flex items-center justify-center"
                    style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
                  >
                    <span className="font-display font-black text-sm text-primary-foreground">
                      {PERSONAL.initials}
                    </span>
                  </div>
                  <span className="font-display font-bold text-xl">Sigireddy Viswesh</span>
                </div>
                <p className="font-mono text-xs text-muted-foreground max-w-xs">
                  Product Engineer · Building systems that scale.
                </p>
              </div>

              {/* Links */}
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((s) => {
                  const Icon = iconMap[s.icon] ?? Github;
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      className="p-2.5 border-2 border-border bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                      style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="p-2.5 border-2 border-border bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="brutal-divider" />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-mono text-xs text-muted-foreground">
                🤖 Sigireddy Viswesh. Crafted with precision and without coffee.
              </p>
              <a
                href="https://github.com/Viswesh934"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                View Source <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
