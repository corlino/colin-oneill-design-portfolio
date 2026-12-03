import type { MDXComponents } from "mdx/types";
import { Columns, Section, Step, Steps } from "@/components/case-study/Section";
import { Figure, Video } from "@/components/case-study/Figure";

/**
 * Styles for plain Markdown inside case studies, plus the custom
 * blocks available in every .mdx file without importing them.
 */
const components: MDXComponents = {
  h2: (props) => <h2 className="text-3xl font-medium leading-tight" {...props} />,
  h3: (props) => <h3 className="text-2xl font-semibold" {...props} />,
  h4: (props) => <h4 className="text-xl font-semibold" {...props} />,
  p: (props) => <p className="text-lg leading-relaxed text-fg-muted" {...props} />,
  ul: (props) => <ul className="ml-5 list-disc space-y-2 text-lg text-fg-muted" {...props} />,
  ol: (props) => <ol className="ml-5 list-decimal space-y-2 text-lg text-fg-muted" {...props} />,
  strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  a: (props) => <a className="text-accent-strong underline underline-offset-4 hover:text-accent-2" {...props} />,
  hr: () => <hr className="my-12 border-border" />,
  Section,
  Columns,
  Steps,
  Step,
  Figure,
  Video,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
