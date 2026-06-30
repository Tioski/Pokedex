import { useNavigate } from "react-router-dom";
import TypeBadge from "./TypeBadge";
import FavoriteButton from "./FavoriteButton";
import { corDoTipo, formatarNumeroPokedex, capitalizar } from "../utils/pokemonUtils";
import "./PokemonCard.css";

function PokemonCard({ pokemon }) {
  const navigate = useNavigate();
  const tipoPrincipal = pokemon.types[0]?.type.name;
  const imagem =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;

  function abrirDetalhes() {
    navigate(`/pokemon/${pokemon.id}`);
  }

  return (
    <article
      className="pokemon-card"
      style={{ "--cor-tipo": corDoTipo(tipoPrincipal) }}
      onClick={abrirDetalhes}
      role="button"
      tabIndex={0}
      onKeyDown={(evento) => evento.key === "Enter" && abrirDetalhes()}
    >
      <div className="pokemon-card__topo">
        <span className="pokemon-card__numero">
          {formatarNumeroPokedex(pokemon.id)}
        </span>
        <FavoriteButton pokemonId={pokemon.id} />
      </div>

      <div className="pokemon-card__imagem-wrapper">
        {imagem ? (
          <img
            src={imagem}
            alt={pokemon.name}
            loading="lazy"
            className="pokemon-card__imagem"
          />
        ) : (
          <div className="pokemon-card__sem-imagem">?</div>
        )}
      </div>

      <h3 className="pokemon-card__nome">{capitalizar(pokemon.name)}</h3>

      <div className="pokemon-card__tipos">
        {pokemon.types.map(({ type }) => (
          <TypeBadge key={type.name} tipo={type.name} />
        ))}
      </div>
    </article>
  );
}

export default PokemonCard;
