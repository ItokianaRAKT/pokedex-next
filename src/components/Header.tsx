"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SpinIcon from "./icons/SpinIcon";
import { useSearch } from "./SearchContext";
import "@/styles/header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { query, setQuery } = useSearch();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateHeight = () => {
      document.documentElement.style.setProperty(
        "--header-height",
        `${header.offsetHeight}px`,
      );
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className={`topbar${scrolled ? " scrolled" : ""}`}>
      <h1>Pokedex</h1>
      <div className="topbar-actions">
        <input
          type="search"
          className="search-input"
          placeholder="Rechercher…"
          aria-label="Rechercher un Pokémon"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Link href="/spin" className="spin-link" aria-label="Lancer le spin">
          <SpinIcon />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
