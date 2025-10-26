import { IoHeartOutline } from "react-icons/io5";
import { FavoritePokemons } from "./FavoritePokemons";

export const metadata = {
  title: "Favoritos",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. ",
};

export default function PokemonsPage() {
  return (
    <div className="flex flex-col">
      <span className=" text-5xl my-2">
        Pokemons favoritos <small className="text-blue-500">Global State</small>
      </span>
      <div className="flex flex-wrap gap-10 items-center justify-center">
        <FavoritePokemons />
      </div>
    </div>
  );
}
