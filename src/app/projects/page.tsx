import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { ProjectListItem } from "@/components/projects/ProjectListItem";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Complete list of design and design engineering work.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-16 md:py-24">
      <header className="mb-14 max-w-2xl animate-fade-up">
        <Typography variant="label" className="mb-3">
          Archive
        </Typography>
        <Typography as="h1" variant="h1">
          All projects
        </Typography>
        <Typography variant="lead" className="mt-4">
          Case studies spanning design systems, accessibility, and the operating
          models that keep product UI coherent at scale.
        </Typography>
      </header>

      <div>
        {projects.map((project) => (
          <ProjectListItem key={project.slug} project={project} />
        ))}
      </div>
    </Container>
  );
}
