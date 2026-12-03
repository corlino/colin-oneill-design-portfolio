import { readFile } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import { imageSize } from "image-size";
import { cn } from "@/lib/cn";

/**
 * Image with optional caption. Dimensions are read from the file at
 * build time, so in MDX you only need:
 *   <Figure src="/pocketwatchproject/competitors.png" alt="..." caption="..." />
 */
export async function Figure({
  src,
  alt,
  caption,
  className,
  sizes = "(min-width: 1280px) 1200px, 100vw",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  sizes?: string;
}) {
  const file = await readFile(path.join(process.cwd(), "public", src));
  const { width, height } = imageSize(file);

  return (
    <figure className={cn("space-y-3", className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        // Animated files are served as-is so they keep animating
        unoptimized={/\.(gif|webp)$/.test(src)}
        className="h-auto w-full rounded-media"
      />
      {caption && <figcaption className="text-sm text-fg-subtle">{caption}</figcaption>}
    </figure>
  );
}

/** Looping, muted, autoplaying product video. */
export function Video({ src, label, className }: { src: string; label: string; className?: string }) {
  return (
    <video
      src={src}
      aria-label={label}
      autoPlay
      loop
      muted
      playsInline
      className={cn("mx-auto w-full max-w-sm rounded-media", className)}
    />
  );
}
