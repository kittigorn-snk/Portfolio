import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, resume highlights, and skills of Kittigorn Wannathip.",
};

const skills = {
  Design: [
    "Design Systems",
    "Interaction Design",
    "Visual Design",
    "Prototyping",
    "Accessibility (WCAG)",
  ],
  Engineering: [
    "Design Tokens",
    "React / Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Component APIs",
  ],
  Practice: [
    "Design Ops",
    "Documentation",
    "Cross-functional facilitation",
    "Critique & mentoring",
  ],
} as const;

const experience = [
  {
    role: "UX/UI Designer · Design Systems",
    org: "Design System Team",
    period: "Present",
    detail:
      "Building and evolving shared foundations—tokens, components, and governance—so product teams ship coherent UI faster.",
  },
  {
    role: "Design Engineer",
    org: "Product Design",
    period: "Prior",
    detail:
      "Bridged Figma and production code: authored primitives, tightened handoff quality, and reduced design–dev drift.",
  },
] as const;

export default function AboutPage() {
  return (
    <Container size="md" className="py-16 md:py-24">
      <header className="mb-14 animate-fade-up">
        <Typography variant="label" className="mb-3">
          About
        </Typography>
        <Typography as="h1" variant="h1">
          Designer who ships systems
        </Typography>
        <Typography variant="lead" className="mt-4 max-w-xl">
          I&apos;m Kittigorn Wannathip—a UX/UI designer with deep roots in Design
          Engineering. I care about the quiet infrastructure that makes product
          craft scalable: tokens, primitives, documentation, and the rituals
          around them.
        </Typography>
      </header>

      <section className="mb-16 space-y-4 border-b border-border pb-16">
        <Typography variant="label">Background</Typography>
        <Typography variant="body-lg" className="max-w-prose">
          My work sits at the intersection of design craft and production
          quality. I partner with engineers to turn visual language into
          reusable code, and with designers to keep the system honest as products
          grow. The goal is always the same: fewer one-offs, clearer decisions,
          better experiences for people using the product.
        </Typography>
        <div className="pt-4">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <section className="mb-16 space-y-8 border-b border-border pb-16">
        <Typography variant="label">Experience</Typography>
        <ul className="space-y-10">
          {experience.map((item) => (
            <li key={item.role} className="grid gap-2 sm:grid-cols-[10rem_1fr]">
              <Typography variant="caption" className="pt-1">
                {item.period}
              </Typography>
              <div className="space-y-2">
                <Typography as="h2" variant="h4">
                  {item.role}
                </Typography>
                <Typography variant="caption">{item.org}</Typography>
                <Typography variant="body" className="text-muted">
                  {item.detail}
                </Typography>
              </div>
            </li>
          ))}
        </ul>
        <Button variant="outline" type="button" disabled title="Add your PDF">
          Download resume
        </Button>
      </section>

      <section className="space-y-8">
        <Typography variant="label">Skills</Typography>
        <div className="grid gap-10 sm:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <Typography as="h2" variant="h5" className="mb-4">
                {group}
              </Typography>
              <ul className="space-y-2">
                {items.map((skill) => (
                  <li key={skill}>
                    <Typography variant="body" className="text-muted">
                      {skill}
                    </Typography>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
