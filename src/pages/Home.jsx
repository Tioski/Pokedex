import { usePokemonList } from "../hooks/usePokemonList";
import SearchBar from "../components/SearchBar";
import PokemonGrid from "../components/PokemonGrid";
import LoadMoreButton from "../components/LoadMoreButton";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { TOTAL_POKEMON } from "../services/pokeApi";
import "./Home.css";

function Home() {
  const { pokemonVisiveis, carregandoLista, carregandoMais, erro, termoBusca, pesquisar, carregarMais, existemMaisPaginas, totalEncontrado, } = usePokemonList();

  return (
    <main className="home">
      <section className="home__intro">
        <h1 className="home__titulo">Pokédex Kanto  Johto  Hoenn</h1>
        <p className="home__subtitulo">
          Explore os {TOTAL_POKEMON} Pokémon das três primeiras gerações.
          Pesquise pelo nome ou número e salve seus favoritos.
        </p>
        <SearchBar valor={termoBusca} aoMudar={pesquisar} />
      </section>

      {erro && (<EmptyState emoji="⚠️" titulo="Algo deu errado" descricao={erro} />)}

      {!erro && carregandoLista && <Loader texto="Carregando a Pokédex..." />}

      {!erro && !carregandoLista && totalEncontrado === 0 && (
        <EmptyState
          titulo="Nenhum Pokémon encontrado" 
          descricao={`Não encontramos nada para "${termoBusca}". Tente outro nome ou número.`} />)}
      {!erro && !carregandoLista && totalEncontrado > 0 && (<> <PokemonGrid listaDePokemon={pokemonVisiveis} />
      {carregandoMais && pokemonVisiveis.length === 0 && (<Loader texto="Buscando Pokémon..." />)}
      {existemMaisPaginas && (<LoadMoreButton aoClicar={carregarMais} carregando={carregandoMais} />)} </>)}
    </main>
  );
}

export default Home;
