import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Old v1 case-study URLs → new /work/<slug> URLs, so links already on
// resumes, LinkedIn, and applications keep working.
const legacyRedirects: Record<string, string> = {
  edwtproject: "ed-wait-times",
  pslsproject: "patient-safety-ai",
  calexisproject: "calexis",
  pocketwatchproject: "pocket-watch",
  pleachproject: "pleach",
  beambuddyproject: "beam-buddy",
};

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // Pin the project root (a stray lockfile in the home folder confuses detection)
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return Object.entries(legacyRedirects).map(([from, to]) => ({
      source: `/projects/${from}`,
      destination: `/work/${to}`,
      permanent: true,
    }));
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
