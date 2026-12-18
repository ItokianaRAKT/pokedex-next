"use client";

import { useMemo } from "react";
import type { Pokemon } from "@/lib/pokemon";
import PokemonCard from "./PokemonCard";
import { useSearch } from "./SearchContext";
import "@/styles/pokemon-card.css";

export default function PokemonGrid({ pokemons }: { pokemons: Pokemon[] }) {
  const { query } = useSearch();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return pokemons;
    return pokemons.filter((pokemon) => pokemon.name.toLowerCase().includes(needle));
  }, [pokemons, query]);

  return (
    <div className="pokemon-grid">
      {filtered.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}
