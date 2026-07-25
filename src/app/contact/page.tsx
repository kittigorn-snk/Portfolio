import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Kittigorn Wannathip.",
};

const socialLinks = [
  { href: "mailto:hello@example.com", label: "hello@example.com" },
  { href: "https://www.linkedin.com", label: "LinkedIn" },
  { href: "https://dribbble.com", label: "Dribbble" },
  { href: "https://github.com", label: "GitHub" },
] as const;

export default function ContactPage() {
  return (
    <Container size="md" className="py-16 md:py-24">
      <header className="mb-14 animate-fade-up">
        <Typography variant="label" className="mb-3">
          Contact
        </Typography>
        <Typography as="h1" variant="h1">
          Let&apos;s talk
        </Typography>
        <Typography variant="lead" className="mt-4 max-w-xl">
          Open to collaborations, design system consulting, and thoughtful
          conversations about craft and process.
        </Typography>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
        <Card padding="lg" className="bg-surface-elevated/80">
          <CardHeader>
            <Typography as="h2" variant="h4">
              Send a message
            </Typography>
            <Typography variant="caption">
              Form UI is ready—wire it to your preferred endpoint when you deploy.
            </Typography>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        <aside className="space-y-8">
          <div>
            <Typography variant="label" className="mb-4">
              Direct
            </Typography>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-base text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Container>
  );
}
