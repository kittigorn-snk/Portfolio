import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Typography } from "@/components/ui/Typography";
import { Tag } from "@/components/ui/Tag";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Articles",
  description: "Notes on design systems, craft, and design engineering.",
};

export default function ArticlesPage() {
  return (
    <Container size="md" className="py-16 md:py-24">
      <header className="mb-14 animate-fade-up">
        <Typography variant="label" className="mb-3">
          Writing
        </Typography>
        <Typography as="h1" variant="h1">
          Articles
        </Typography>
        <Typography variant="lead" className="mt-4 max-w-xl">
          Thoughts on systems, craft, and the space between design and code.
        </Typography>
      </header>

      <ul className="divide-y divide-border border-y border-border">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link
              href={`/articles#${article.slug}`}
              id={article.slug}
              className="group flex flex-col gap-3 py-8 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{article.readingTime}</span>
              </div>
              <Typography
                as="h2"
                variant="h3"
                className="transition-colors group-hover:text-accent"
              >
                {article.title}
              </Typography>
              <Typography variant="body" className="max-w-prose text-muted">
                {article.excerpt}
              </Typography>
              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                {article.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
