export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
};

export const articles: Article[] = [
  {
    slug: "tokens-before-components",
    title: "Tokens before components",
    excerpt:
      "Why semantic tokens should land before you invent another Button variant—and how that decision compounds.",
    date: "2025-11-12",
    readingTime: "6 min",
    tags: ["Design Systems", "Tokens"],
  },
  {
    slug: "design-engineering-handshake",
    title: "The design–engineering handshake",
    excerpt:
      "Practical rituals that keep Figma and code from drifting apart without slowing either side down.",
    date: "2025-08-03",
    readingTime: "8 min",
    tags: ["Design Engineering", "Process"],
  },
  {
    slug: "quiet-interfaces",
    title: "Quiet interfaces still need hierarchy",
    excerpt:
      "Minimal doesn't mean flat. Notes on type, space, and contrast when the UI should get out of the way.",
    date: "2025-03-21",
    readingTime: "5 min",
    tags: ["Craft", "Typography"],
  },
];
