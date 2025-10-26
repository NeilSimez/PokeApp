import {
  PokemonsGrid,
  PokemonsResponse,
  SimplePokemon,
} from "../../../pokemons";

const getPokemons = async (
  limit = 20,
  offset = 0
): Promise<SimplePokemon[]> => {
  const data: PokemonsResponse = await fetch(
    ` https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  ).then((res) => res.json());
  const pokemons = data.results.map((pokemon) => ({
    id: pokemon.url.split("/").at(-2)!,
    name: pokemon.name,
  }));
  // throw notFound;
  return pokemons;
};

export default async function PokemonsPage() {
  const pokemons = await getPokemons(151);

  return (
    <div className="flex flex-col">
      <span className=" text-5xl my-2">
        Listado de pokemos <small className="text-blue-500">estatico</small>
      </span>
      <div className="flex flex-wrap gap-10 items-center justify-center">
        <PokemonsGrid pokemons={pokemons} />
      </div>
    </div>
  );
}
