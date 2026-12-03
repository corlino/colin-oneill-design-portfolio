"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { featuredProjects } from "@/lib/projects";
import { cn } from "@/lib/cn";

type Item = (typeof featuredProjects)[number];

export function HeroCarousel({ items }: { items: Item[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 5000);
    return () => clearInterval(id);
  }, [paused, reduce, items.length]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured case studies"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[2080/2218] max-h-[70vh] w-full">
        {items.map((item, i) => {
          const active = i === index;
          return (
            <Link
              key={item.slug}
              href={`/work/${item.slug}`}
              aria-hidden={!active}
              tabIndex={active ? 0 : -1}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                active ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <Image
                src={item.feature.src}
                alt={`${item.title}: view case study`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={i === 0}
                className="object-contain transition-transform duration-300 hover:scale-[1.02]"
              />
            </Link>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous case study"
          className="grid size-10 place-items-center rounded-full border border-border-strong bg-surface hover:bg-bg-muted"
        >
          ←
        </button>
        <div className="flex gap-2">
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${item.title}`}
              aria-current={i === index}
              className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-fg" : "w-2 bg-border-strong")}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next case study"
          className="grid size-10 place-items-center rounded-full border border-border-strong bg-surface hover:bg-bg-muted"
        >
          →
        </button>
      </div>
    </div>
  );
}
