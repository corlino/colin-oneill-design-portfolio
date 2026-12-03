import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-fg-subtle md:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            LinkedIn
          </a>
          <a href={site.links.artstation} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            ArtStation
          </a>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
