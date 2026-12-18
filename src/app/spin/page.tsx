import { getPokemons } from "@/lib/pokemon";
import SpinGame from "@/components/SpinGame";

export default async function SpinPage() {
  const pokemons = await getPokemons();

  return (
    <main>
      <SpinGame pokemons={pokemons} />
    </main>
  );
}
