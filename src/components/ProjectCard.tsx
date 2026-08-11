import { motion } from "framer-motion";
import { Github, ExternalLink, Building2, Globe, Bot, Package } from "lucide-react";
import { ProjectCategory } from "@/config/portfolio.config";

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  code?: string;
  live?: string;
  category: ProjectCategory;
  highlight?: string;
  index?: number;
}

const categoryIcon: Record<ProjectCategory, React.FC<{ className?: string }>> = {
  enterprise: Building2,
  web: Globe,
  ai: Bot,
  oss: Package,
};

const categoryLabel: Record<ProjectCategory, string> = {
  enterprise: "Enterprise",
  web: "Web",
  ai: "AI / ML",
  oss: "Open Source",
};

const ProjectCard = ({
  id,
  title,
  description,
  image,
  tags,
  code,
  live,
  category,
  highlight,
  index = 0,
}: ProjectCardProps) => {
  const CatIcon = categoryIcon[category];

  return (
    <motion.article
      className="brutal-card flex flex-col overflow-hidden group"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden border-b-2 border-border bg-secondary">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80";
          }}
        />
        {/* Category chip */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-background border-2 border-border font-mono text-xs font-bold"
          style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
        >
          <CatIcon className="w-3 h-3" />
          {categoryLabel[category]}
        </div>
        {/* Highlight badge */}
        {highlight && (
          <div className="absolute top-3 right-3 px-2.5 py-1 bg-primary border-2 border-border text-primary-foreground font-mono text-xs font-bold"
            style={{ boxShadow: "2px 2px 0px 0px var(--brutal-border)" }}
          >
            {highlight}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Issue number + title */}
        <div className="flex items-start gap-3 mb-3">
          <div className="issue-badge mt-0.5 flex-shrink-0">
            {String(id).padStart(2, "0")}
          </div>
          <h3 className="font-display font-bold text-lg leading-snug text-foreground">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tags.slice(0, 5).map((tag) => (
            <span key={tag} className="brutal-tag">
              {tag}
            </span>
          ))}
          {tags.length > 5 && (
            <span className="brutal-tag text-muted-foreground">
              +{tags.length - 5}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 border-t-2 border-border pt-4">
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn text-xs py-1.5 px-3"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live
            </a>
          )}
          {code && (
            <a
              href={code}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn-ghost text-xs py-1.5 px-3"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}
          {!live && !code && (
            <span className="font-mono text-xs text-muted-foreground">
              Private / Internal project
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
