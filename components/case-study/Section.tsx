import type { ReactNode } from "react";

/**
 * A case-study section: small uppercase eyebrow + headline + body.
 * In MDX:
 *   <Section eyebrow="Problem space" title="Tracking money is hard">
 *   Markdown body goes here.
 *   </Section>
 */
export function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-border py-16 first:border-t-0">
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-fg-subtle">{eyebrow}</p>
      )}
      {title && <h2 className="mb-6 text-3xl font-medium leading-tight">{title}</h2>}
      <div className="space-y-6">{children}</div>
    </section>
  );
}

/** Side-by-side layout on desktop, stacked on mobile. Wrap each column in a <div>. */
export function Columns({ children, align = "start" }: { children: ReactNode; align?: "start" | "center" }) {
  return (
    <div className={`grid gap-10 md:grid-cols-2 md:gap-16 ${align === "center" ? "items-center" : "items-start"}`}>
      {children}
    </div>
  );
}

/** Numbered process cards, e.g. the 01–05 steps in an executive summary. */
export function Steps({ children }: { children: ReactNode }) {
  return <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{children}</ol>;
}

export function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <li className="rounded-card border border-border bg-bg-subtle p-5">
      <p className="mb-2 text-xs font-semibold tracking-wider text-fg-subtle">{n}</p>
      <h3 className="mb-2 font-medium">{title}</h3>
      <div className="text-sm text-fg-muted [&_p]:text-sm">{children}</div>
    </li>
  );
}
