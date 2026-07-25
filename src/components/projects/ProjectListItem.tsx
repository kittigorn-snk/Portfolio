import Link from "next/link";
import { Typography } from "@/components/ui/Typography";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

const toneStyles: Record<Project["imageTone"], string> = {
  forest:
    "bg-[radial-gradient(ellipse_at_30%_20%,#2a6b56_0%,#1a4d3e_45%,#0f2e26_100%)]",
  slate:
    "bg-[radial-gradient(ellipse_at_70%_30%,#5a6570_0%,#3a4550_50%,#1e242b_100%)]",
  sand: "bg-[radial-gradient(ellipse_at_40%_60%,#c4b8a5_0%,#9a8f7c_50%,#6b6356_100%)]",
  ink: "bg-[radial-gradient(ellipse_at_60%_20%,#3a3a3a_0%,#1c1c1c_55%,#0a0a0a_100%)]",
};

type ProjectListItemProps = {
  project: Project;
  priority?: boolean;
};

export function ProjectListItem({ project }: ProjectListItemProps) {
  return (
    <article className="group border-b border-border py-10 first:pt-0 last:border-b-0 last:pb-0 md:py-14">
      <Link
        href={`/projects/${project.slug}`}
        className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
      >
        {/* Image — left */}
        <div
          className={cn(
            "relative aspect-[4/3] w-full overflow-hidden rounded-md",
            "transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover:scale-[1.015]",
            toneStyles[project.imageTone],
          )}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_40%,rgba(255,255,255,0.06)_100%)]" />
          <div className="absolute bottom-4 left-4 font-mono text-xs tracking-wide text-white/70">
            {project.year}
          </div>
        </div>

        {/* Details — right */}
        <div className="flex flex-col gap-4">
          <Typography variant="label">{project.role}</Typography>
          <Typography
            as="h2"
            variant="h2"
            className="transition-colors group-hover:text-accent"
          >
            {project.title}
          </Typography>
          <Typography variant="lead" className="max-w-md text-base md:text-lg">
            {project.description}
          </Typography>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
            {project.tags.map((tag, index) => (
              <span key={tag} className="inline-flex items-center gap-3">
                <Tag>{tag}</Tag>
                {index < project.tags.length - 1 && (
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
          <span className="pt-2 text-sm font-medium text-accent underline-offset-4 group-hover:underline">
            View case study
          </span>
        </div>
      </Link>
    </article>
  );
}
