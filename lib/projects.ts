/**
 * Project registry: the single source of truth for every case study.
 *
 * - Metadata (cards, headers, ordering, featured carousel) lives here.
 * - The long-form body of each case study lives in content/work/<slug>.mdx.
 *
 * Adding a case study = add an entry here + create its .mdx file.
 */

export type ProjectCategory = "healthcare" | "other";

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  /** One-line card description */
  summary: string;
  /** Longer one-sentence pitch shown under the case-study title */
  tagline: string;
  company: string;
  year: string;
  category: ProjectCategory;
  /** Card thumbnail */
  cover: ImageRef;
  /** Full-width banner at the top of the case study */
  hero: ImageRef;
  /** If set, the project appears in the homepage hero carousel */
  feature?: ImageRef;
  duration: string;
  role: string;
  tools: string[];
  team?: string;
};

export const projects: Project[] = [
  {
    slug: "ed-wait-times",
    title: "ED Wait Times Website Redesign",
    summary: "Improving the decision-making process for patients.",
    tagline: "Improving the decision-making process for patients.",
    company: "Fraser Health Authority",
    year: "2025",
    category: "healthcare",
    cover: { src: "/edwttn.png", alt: "ED Wait Times redesign screens", width: 2500, height: 1800 },
    hero: { src: "/edwtproject/edwtHeroImage.png", alt: "High-level mockups of the ED Wait Times platform", width: 4320, height: 1200 },
    feature: { src: "/edwtproject/feature.png", alt: "ED Wait Times redesign preview", width: 2080, height: 2218 },
    duration: "August – November",
    role: "UX/UI Designer",
    tools: ["Figma"],
  },
  {
    slug: "patient-safety-ai",
    title: "AI Patient Safety Platform",
    summary: "Integrating AI with patient safety data to reduce harm.",
    tagline: "Integrating AI with patient safety data to reduce harm.",
    company: "Fraser Health Authority",
    year: "2025",
    category: "healthcare",
    cover: { src: "/pslstn.png", alt: "AI Patient Safety Platform screens", width: 2500, height: 1800 },
    hero: { src: "/pslsproject/pslsHeroImage.png", alt: "High-level mockups of the PSLS platform", width: 4320, height: 1200 },
    duration: "February – October",
    role: "UX/UI Designer",
    tools: ["Figma", "Adobe Photoshop"],
  },
  {
    slug: "calexis",
    title: "Calexis AI Chatbot Teams App",
    summary: "Enhancing the way digital support teams respond to solutions.",
    tagline: "Enhancing the way digital support teams respond to solutions.",
    company: "Fraser Health Authority",
    year: "2025",
    category: "healthcare",
    cover: { src: "/calexistn.png", alt: "Calexis chatbot interface", width: 2500, height: 1800 },
    hero: { src: "/calexisproject/calexisHeroImage.png", alt: "Calexis chatbot high-level designs", width: 4320, height: 1200 },
    duration: "January – June",
    role: "UX/UI Designer",
    tools: ["Figma"],
  },
  {
    slug: "pocket-watch",
    title: "Pocket Watch Mobile App",
    summary: "Concept designed to improve personal financial management.",
    tagline: "A mobile app concept designed to improve management and tracking of finances.",
    company: "Personal Project",
    year: "2026",
    category: "other",
    cover: { src: "/pocketwatchtn.png", alt: "Pocket Watch app screens", width: 2500, height: 1800 },
    hero: { src: "/pocketwatchproject/pocketwatchHeroImage.png", alt: "Pocket Watch app screens", width: 4320, height: 1200 },
    feature: { src: "/pocketwatchproject/feature.png", alt: "Pocket Watch app preview", width: 2080, height: 2218 },
    duration: "December – January",
    role: "Product Designer",
    tools: ["Figma"],
  },
  {
    slug: "pleach",
    title: "Pleach App",
    summary: "Creating efficiency in the legal tech industry.",
    tagline: "Compliance checklist feature for legal and case documentation.",
    company: "Personal Project",
    year: "2025",
    category: "other",
    cover: { src: "/pleachtn.png", alt: "Pleach app screens", width: 2500, height: 1800 },
    hero: { src: "/pleachproject/pleachHeroImage.png", alt: "Pleach platform screens", width: 4320, height: 1200 },
    feature: { src: "/pleachproject/feature.png", alt: "Pleach app preview", width: 2080, height: 2218 },
    duration: "September – Present",
    role: "Product Designer & Developer",
    tools: ["GitHub", "TypeScript", "Figma", "OpenAI ChatGPT"],
  },
  {
    slug: "beam-buddy",
    title: "Beam Buddy",
    summary: "A flashlight toy designed for an often-overlooked user group.",
    tagline:
      "A flashlight toy designed with simple usability, appealing aesthetic, and with the ability to help alleviate fear of the dark.",
    company: "Simon Fraser University",
    year: "2023",
    category: "other",
    cover: { src: "/beambuddytn.png", alt: "Beam Buddy flashlight toy", width: 2500, height: 1800 },
    hero: { src: "/beambuddyproject/beambuddyHeroImage.png", alt: "Beam Buddy flashlight toy", width: 4320, height: 1200 },
    duration: "October – November",
    role: "Product Designer, 3D Designer, UX Researcher, Graphic Designer",
    tools: ["Figma", "Blender"],
    team: "Classmate (UX Designer/Researcher)",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectsByCategory = (category: ProjectCategory) =>
  projects.filter((p) => p.category === category);

export const featuredProjects = projects.filter(
  (p): p is Project & { feature: ImageRef } => Boolean(p.feature),
);

/** Two other projects to suggest at the end of a case study */
export function relatedProjects(slug: string, count = 2) {
  const i = projects.findIndex((p) => p.slug === slug);
  return Array.from({ length: count }, (_, n) => projects[(i + n + 1) % projects.length]);
}
