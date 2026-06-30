import { useEffect, useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import { fetchPokemonDetailsBatch } from "../services/pokeApi";
import PokemonGrid from "../components/PokemonGrid";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import "./Favorites.css";

function Favorites() {
  const { favoritos } = useFavorites();
  const [pokemonFavoritos, setPokemonFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarFavoritos() {
      if (favoritos.length === 0) {
        setPokemonFavoritos([]);
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        const detalhes = await fetchPokemonDetailsBatch(favoritos);
        setPokemonFavoritos(detalhes);
        setErro(null);
      } catch {
        setErro("Não foi possível carregar seus Pokémon favoritos.");
      } finally {
        setCarregando(false);
      }
    }

    carregarFavoritos();
  }, [favoritos]);

  return (
    <main className="favorites-page">
      <h1 className="favorites-page__titulo">Seus favoritos</h1>
      <p className="favorites-page__subtitulo">
        Pokémon salvos neste navegador ({favoritos.length}).
      </p>

      {erro && <EmptyState emoji="⚠️" titulo="Algo deu errado" descricao={erro} />}

      {!erro && carregando && <Loader texto="Carregando favoritos..." />}

      {!erro && !carregando && favoritos.length === 0 && (
        <EmptyState
          emoji="🤍" titulo="Nenhum favorito ainda" descricao='Clique no coração de um Pokémon na Pokédex para salvá-lo aqui.' />)}
      {!erro && !carregando && pokemonFavoritos.length > 0 && (
        <PokemonGrid listaDePokemon={pokemonFavoritos} />
      )}
    </main>
  );
}

export default Favorites;
