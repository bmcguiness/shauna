"use client";

import Link from "next/link";
import { useState } from "react";
import { featured } from "@/content/books";

const links = [
  { href: "/#books", label: "Books" },
  { href: "/#stories", label: "Stories & Poetry" },
  { href: "/#praise", label: "Praise" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-ink/95 text-cream backdrop-blur">
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-tight">
          Shauna McGuiness
        </Link>

        <button
          type="button"
          className="p-2 md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className={`my-1.5 block h-0.5 w-6 bg-cream transition ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`my-1.5 block h-0.5 w-6 bg-cream transition ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>

        <div
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col items-start gap-5 border-b border-white/10 bg-ink px-5 pt-6 pb-7 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-[15px] text-muted-light hover:text-cream"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={featured.amazon}
            target="_blank"
            rel="noopener"
            className="rounded bg-mustard px-4 py-2 text-sm font-semibold text-ink hover:bg-[#d8ac52]"
          >
            Buy In Passing
          </a>
        </div>
      </nav>
    </header>
  );
}
