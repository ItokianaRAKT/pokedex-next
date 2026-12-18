"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SpinIcon from "./icons/SpinIcon";
import { useSearch } from "./SearchContext";
import "@/styles/header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { query, setQuery } = useSearch();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`topbar${scrolled ? " scrolled" : ""}`}>
      <h1>Pokedex</h1>
      <div className="topbar-actions">
        <input
          type="search"
          className="search-input"
          placeholder="Rechercher un Pokémon..."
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
