"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Typography } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

const fieldClass = cn(
  "w-full rounded-md border border-border bg-background px-3 py-2.5",
  "font-sans text-sm text-foreground placeholder:text-muted-foreground",
  "transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30",
);

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="space-y-2 py-6">
        <Typography as="h3" variant="h5">
          Message noted
        </Typography>
        <Typography variant="body" className="text-muted">
          This is a front-end stub. Connect the form to an API route or service
          (e.g. Resend, Formspree) when you&apos;re ready to go live.
        </Typography>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={fieldClass}
          placeholder="Your name"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={fieldClass}
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-sm font-medium text-foreground"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={cn(fieldClass, "resize-y min-h-[120px]")}
          placeholder="What would you like to discuss?"
        />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send message
      </Button>
    </form>
  );
}
