"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Pokemon } from "@/lib/pokemon";
import PokemonCard from "./PokemonCard";
import "@/styles/spin.css";

type Phase = "idle" | "spinning" | "result";

const SPIN_DURATION = 2400;

export default function SpinGame({ pokemons }: { pokemons: Pokemon[] }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<Pokemon | null>(null);
  const [rotation, setRotation] = useState(0);

  function spin() {
    if (phase === "spinning" || pokemons.length === 0) return;

    const pokemon = pokemons[Math.floor(Math.random() * pokemons.length)];
    const target =
      rotation + (5 + Math.floor(Math.random() * 4)) * 360;

    setPhase("spinning");
    setResult(null);
    setRotation(target);

    window.setTimeout(() => {
      setResult(pokemon);
      setPhase("result");
    }, SPIN_DURATION);
  }

  return (
    <div className="spin-page">
      <div className="spin-wheel-area">
        <div
          className={`spin-wheel${phase === "spinning" ? " spinning" : ""}`}
          style={{ "--rotation": `${rotation}deg` } as CSSProperties}
          aria-hidden="true"
        >
          <div className="spin-wheel-face" />
          <div className="spin-pokemon">
            {result ? `N°${String(result.id).padStart(3, "0")}` : "?"}
          </div>
        </div>

        <div className="spin-pointer" aria-hidden="true" />
      </div>

      <div className="spin-actions">
        {phase === "result" ? (
          <>
            <button type="button" className="spin-button" onClick={spin}>
              Refaire un spin
            </button>
            <Link href="/" className="spin-exit">
              Retour au Pokédex
            </Link>
          </>
        ) : (
          <button
            type="button"
            className="spin-button"
            onClick={spin}
            disabled={phase === "spinning"}
          >
            {phase === "spinning" ? "Spin en cours..." : "Lancer le spin"}
          </button>
        )}
      </div>

      <div className="spin-result" aria-live="polite">
        {phase === "result" && result && (
          <>
            <h2>Vous avez obtenu {result.name} !</h2>
            <div className="spin-card">
              <PokemonCard pokemon={result} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
