import { getPokemons } from "@/lib/pokemon";
import SpinGame from "@/components/SpinGame";

export default async function SpinPage() {
  const pokemons = await getPokemons();

  return (
    <main className="spin-main">
      <SpinGame pokemons={pokemons} />
    </main>
  );
}
