import { getPokemons } from "@/lib/pokemon";
import PokemonCard from "@/components/PokemonCard";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </main>
  );
}
