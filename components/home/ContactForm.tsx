"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactState } from "@/app/actions";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const field =
  "w-full rounded-control border border-border-strong bg-surface px-3 py-2 text-base placeholder:text-fg-subtle focus:border-focus focus:outline-none focus:ring-2 focus:ring-focus/20";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContactForm, {});

  return (
    <form action={action} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" required autoComplete="name" className={field} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className={field} placeholder="How can I help?" />
      </div>

      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Company <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>

      <p
        role="status"
        className={cn(
          "rounded-control p-4 text-sm empty:hidden",
          state.success ? "bg-success-soft text-success" : "bg-danger-soft text-danger",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
