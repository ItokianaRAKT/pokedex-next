import { cacheLife } from "next/cache";

const POKEAPI_BASE = "https://pokeapi.co/api/v2/pokemon";
const LIMIT = 100;
// PokeAPI resets connections when hit with 100 parallel requests.
const DETAIL_BATCH_SIZE = 10;

export type PokemonStat = {
  name: string;
  value: number;
};

export type Pokemon = {
  id: number;
  name: string;
  image: string | null;
  types: string[];
  stats: PokemonStat[];
  height: number;
  weight: number;
};

type PokemonListResponse = {
  results: { url: string }[];
};

type PokemonApiData = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    other?: {
      "official-artwork"?: {
        front_default?: string | null;
      };
    };
  };
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

export async function getPokemons(): Promise<Pokemon[]> {
  "use cache";
  cacheLife("days");

  const response = await fetch(`${POKEAPI_BASE}?limit=${LIMIT}`);
  if (!response.ok) {
    throw new Error(`PokeAPI list request failed (${response.status})`);
  }

  const data: PokemonListResponse = await response.json();

  const pokemons: Pokemon[] = [];
  for (let i = 0; i < data.results.length; i += DETAIL_BATCH_SIZE) {
    const batch = data.results.slice(i, i + DETAIL_BATCH_SIZE);
    pokemons.push(
      ...(await Promise.all(batch.map((pokemon) => getPokemon(pokemon.url)))),
    );
  }

  return pokemons;
}

async function getPokemon(url: string): Promise<Pokemon> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`PokeAPI request failed (${response.status})`);
  }

  const data: PokemonApiData = await response.json();

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other?.["official-artwork"]?.front_default ?? null,
    types: data.types.map((type) => type.type.name),
    stats: data.stats.map((stat) => ({
      name: stat.stat.name,
      value: stat.base_stat,
    })),
    height: data.height,
    weight: data.weight,
  };
}
