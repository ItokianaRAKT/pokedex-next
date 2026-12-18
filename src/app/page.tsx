import { getPokemons } from "@/lib/pokemon";
import PokemonGrid from "@/components/PokemonGrid";

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <main>
      <PokemonGrid pokemons={pokemons} />
    </main>
  );
}
