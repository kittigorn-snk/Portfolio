import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { Tag } from "@/components/ui/Tag";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  type Project,
} from "@/data/projects";
import { cn } from "@/lib/utils";

const toneStyles: Record<Project["imageTone"], string> = {
  forest:
    "bg-[radial-gradient(ellipse_at_30%_20%,#2a6b56_0%,#1a4d3e_45%,#0f2e26_100%)]",
  slate:
    "bg-[radial-gradient(ellipse_at_70%_30%,#5a6570_0%,#3a4550_50%,#1e242b_100%)]",
  sand: "bg-[radial-gradient(ellipse_at_40%_60%,#c4b8a5_0%,#9a8f7c_50%,#6b6356_100%)]",
  ink: "bg-[radial-gradient(ellipse_at_60%_20%,#3a3a3a_0%,#1c1c1c_55%,#0a0a0a_100%)]",
};

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const sections = [
    { label: "Challenge", body: project.process.challenge },
    { label: "Approach", body: project.process.approach },
    { label: "Outcome", body: project.process.outcome },
  ] as const;

  return (
    <article>
      <div className={cn("relative h-56 w-full md:h-72", toneStyles[project.imageTone])}>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,var(--background)_100%)]" />
      </div>

      <Container size="md" className="-mt-16 pb-20 md:-mt-20 md:pb-28">
        <Link
          href="/projects"
          className="mb-8 inline-block text-sm text-muted transition-colors hover:text-foreground"
        >
          ← All projects
        </Link>

        <header className="animate-fade-up space-y-5 border-b border-border pb-10">
          <Typography variant="label">
            {project.year} · {project.role}
          </Typography>
          <Typography as="h1" variant="h1">
            {project.title}
          </Typography>
          <Typography variant="lead">{project.summary}</Typography>
          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-2">
            {project.tags.map((tag, index) => (
              <span key={tag} className="inline-flex items-center gap-3">
                <Tag variant="accent">{tag}</Tag>
                {index < project.tags.length - 1 && (
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-12 space-y-14">
          {sections.map((section) => (
            <section key={section.label} className="animate-fade-up">
              <Typography variant="label" className="mb-3">
                {section.label}
              </Typography>
              <Typography variant="body-lg" className="max-w-prose">
                {section.body}
              </Typography>
            </section>
          ))}
        </div>
      </Container>
    </article>
  );
}
