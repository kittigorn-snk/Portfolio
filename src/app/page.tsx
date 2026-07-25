import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { ProjectListItem } from "@/components/projects/ProjectListItem";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div>
      {/* Hero — brand-first, one composition */}
      <section className="border-b border-border">
        <Container className="flex min-h-[70vh] flex-col justify-end pb-16 pt-20 md:pb-24 md:pt-28">
          <Typography
            variant="label"
            className="animate-fade-up mb-6 text-accent"
          >
            UX/UI · Design Systems · Design Engineering
          </Typography>
          <Typography
            as="h1"
            variant="display"
            className="animate-fade-up max-w-3xl"
          >
            kittigorn wannathip
          </Typography>
          <Typography
            variant="lead"
            className="animate-fade-up-delay mt-6 max-w-xl"
          >
            I design and engineer systems that help teams ship coherent,
            accessible product experiences—with less friction and more craft.
          </Typography>
          <div className="animate-fade-up-delay mt-10 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              View all projects
            </Link>
            <Link
              href="/about"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              About me
            </Link>
          </div>
        </Container>
      </section>

      {/* Featured projects — vertical stack, image left / details right */}
      <section>
        <Container className="py-16 md:py-24">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <Typography variant="label" className="mb-3">
                Selected work
              </Typography>
              <Typography as="h2" variant="h2">
                Featured projects
              </Typography>
            </div>
            <Link
              href="/projects"
              className="hidden text-sm font-medium text-accent underline-offset-4 hover:underline sm:inline"
            >
              See all
            </Link>
          </div>

          <div>
            {featured.map((project) => (
              <ProjectListItem key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
