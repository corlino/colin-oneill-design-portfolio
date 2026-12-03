"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-full items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={close}>
          <Image src="/Logo.png" alt="" width={40} height={40} className="size-10 object-contain" priority />
          <span className="text-lg font-medium">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-fg-muted transition-colors hover:text-fg">
              {item.label}
            </Link>
          ))}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent-strong transition-colors hover:text-accent-2"
          >
            Resume
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden className="relative block h-3.5 w-5">
            <span className={cn("absolute left-0 h-0.5 w-5 bg-fg transition-transform", open ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 top-1.5 h-0.5 w-5 bg-fg transition-opacity", open && "opacity-0")} />
            <span className={cn("absolute left-0 h-0.5 w-5 bg-fg transition-transform", open ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-b border-border bg-bg md:hidden"
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={close} className="block py-2 text-lg text-fg-muted hover:text-fg">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-lg font-medium text-accent-strong"
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
