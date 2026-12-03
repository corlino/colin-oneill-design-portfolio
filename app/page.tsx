import { ContactForm } from "@/components/home/ContactForm";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { featuredProjects, projectsByCategory } from "@/lib/projects";
import { site } from "@/lib/site";

const process = [
  {
    step: "Discover",
    verb: "Explore",
    body: "I surface problems and opportunities through stakeholder interviews, user research, and analytics — casting a wide net to understand context and constraints.",
    artifacts: "Research notes, user journey maps, analytics insights, sketches",
  },
  {
    step: "Define",
    verb: "Synthesize",
    body: "I synthesize research into clear problem statements, prioritized user needs, and success criteria that align with business goals.",
    artifacts: "Problem documentation, personas, user flows, prioritized roadmap, empathy maps",
  },
  {
    step: "Develop",
    verb: "Iterate",
    body: "I rapidly ideate, wireframe, and prototype multiple solutions, collaborating closely with PMs and engineers to test feasibility.",
    artifacts: "Wireframes, design systems, high-fidelity designs, interactive prototypes",
  },
  {
    step: "Deliver",
    verb: "Validate",
    body: "I validate solutions through usability testing and metrics, then hand off polished specs and work with engineering to ship and measure impact.",
    artifacts: "Usability reports, final prototypes, success metrics, delivery plan",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <Reveal className="space-y-6">
          <p className="text-3xl md:text-4xl">I’m Colin,</p>
          <h1 className="text-5xl font-semibold leading-tight md:text-7xl">Product &amp; UX/UI Designer</h1>
          <p className="text-3xl text-fg-muted md:text-4xl">Based in North America</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <ButtonLink href="#work" size="lg">
              Check out my work ↓
            </ButtonLink>
            <ButtonLink href={site.resume} external variant="secondary" size="lg">
              Read my resume
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <HeroCarousel items={featuredProjects} />
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className="container-page grid gap-10 border-t border-border py-12 md:grid-cols-2">
        <Reveal>
          <h2 className="mb-2 text-lg font-medium">About</h2>
          <p className="text-lg leading-relaxed text-fg-muted">
            I’ve led projects where insights from interviews, testing, and competitor analysis directly influenced key
            design and product decisions. I also have experience building and scaling design systems that create
            consistency, improve collaboration between design and engineering, and enable teams to ship more
            efficiently.{" "}
            <span className="font-medium text-fg">
              My goal is to always create thoughtful, human-centered experiences that solve real problems and support
              business needs.
            </span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="space-y-4 rounded-card border border-border bg-bg-subtle p-6 text-lg">
            <div>
              <dt className="text-fg-subtle">Currently @</dt>
              <dd className="font-medium">Fraser Health Authority</dd>
            </div>
            <div>
              <dt className="text-fg-subtle">Previously @</dt>
              <dd className="font-medium">Precision NanoSystems Inc.</dd>
              <dd className="font-medium">Simon Fraser University — Segal School</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {/* Work */}
      <section id="work" className="bg-accent-soft py-20">
        <div className="container-page space-y-20">
          <div>
            <h2 className="mb-10 text-center text-3xl font-light md:text-4xl">Healthcare Products</h2>
            <ProjectGrid projects={projectsByCategory("healthcare")} />
          </div>
          <div>
            <h2 className="mb-10 text-center text-3xl font-light md:text-4xl">Other Products</h2>
            <ProjectGrid projects={projectsByCategory("other")} />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="container-page py-24">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="mb-6 text-3xl font-light md:text-4xl">How I Work</h2>
          <p className="text-lg text-fg-muted">
            My work typically follows a structured, end-to-end design process that spans from early-stage exploration
            to validated, production-quality solutions.
          </p>
        </Reveal>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <li key={p.step}>
              <Reveal delay={i * 0.08} className="h-full rounded-card border border-border p-6 transition-shadow hover:shadow-lg">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="font-medium">
                    {i + 1}. {p.step}
                  </h3>
                  <span className="text-xs text-fg-subtle">{p.verb}</span>
                </div>
                <p className="mb-3 text-sm leading-relaxed text-fg-muted">{p.body}</p>
                <p className="text-xs text-fg-subtle">Artifacts: {p.artifacts}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-accent-soft py-24">
        <div className="container-page">
          <div className="mx-auto max-w-xl">
          <Reveal className="mb-10 text-center">
            <h2 className="mb-6 text-3xl font-light md:text-4xl">Let’s Work Together</h2>
            <p className="text-lg text-fg-muted">
              I’m always interested in new opportunities and collaborations. Feel free to reach out if you’d like to
              discuss a project.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
