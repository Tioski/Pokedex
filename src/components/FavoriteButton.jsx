import { useFavorites } from "../context/FavoritesContext";
import "./FavoriteButton.css";

function FavoriteButton({ pokemonId, tamanho = "normal" }) {
  const { ehFavorito, alternarFavorito } = useFavorites();
  const favoritado = ehFavorito(pokemonId);

  function lidarComClique(evento) {
    evento.stopPropagation();
    evento.preventDefault();
    alternarFavorito(pokemonId);
  }

  return (
    <button
      type="button"
      className={`favorite-button favorite-button--${tamanho} ${
        favoritado ? "favorite-button--ativo" : ""
      }`}
      onClick={lidarComClique}
      aria-pressed={favoritado}
      aria-label={
        favoritado ? "Remover dos favoritos" : "Adicionar aos favoritos"
      }
      title={favoritado ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <svg viewBox="0 0 24 24" fill={favoritado ? "currentColor" : "none"}>
        <path
          d="M12 20.4c-.25 0-.5-.08-.7-.24C7.1 16.96 3 13.66 3 9.6 3 6.8 5.2 4.6 7.9 4.6c1.6 0 3.1.78 4.1 2.04 1-1.26 2.5-2.04 4.1-2.04 2.7 0 4.9 2.2 4.9 5 0 4.06-4.1 7.36-8.3 10.56-.2.16-.45.24-.7.24z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export default FavoriteButton;
