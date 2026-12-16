"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

const links = (
  <nav aria-label="Main">
    <Link href="/about">About</Link>
    <Link href="/projects">Work</Link>
    <Link href="/blog">Writing</Link>
    <Link href="/resume">Résumé</Link>
    <Link href="/contact">Contact</Link>
  </nav>
);

export default function Header() {
  return (
    <header className="mast">
      <Link className="signature" href="/">
        Shankhadeep Dey
      </Link>
      {links}
      <details
        key={usePathname()}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a"))
            event.currentTarget.open = false;
        }}
      >
        <summary>Menu</summary>
        {links}
      </details>
    </header>
  );
}
