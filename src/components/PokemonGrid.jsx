import PokemonCard from "./PokemonCard";
import "./PokemonGrid.css";

function PokemonGrid({ listaDePokemon }) {
  return (
    <div className="pokemon-grid">
      {listaDePokemon.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}

export default PokemonGrid;
