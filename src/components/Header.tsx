"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import "@/styles/header.css";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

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
      <ThemeToggle />
    </header>
  );
}
