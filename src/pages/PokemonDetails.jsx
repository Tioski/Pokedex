import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  fetchPokemonDetails,
  fetchPokemonSpecies,
  TOTAL_POKEMON,
} from "../services/pokeApi";
import TypeBadge from "../components/TypeBadge";
import StatBar from "../components/StatBar";
import FavoriteButton from "../components/FavoriteButton";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { capitalizar, corDoTipo, formatarNumeroPokedex } from "../utils/pokemonUtils";
import "./PokemonDetails.css";

function PokemonDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState(null);
  const [especie, setEspecie] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let cancelado = false;

    async function carregarPokemon() {
      try {
        setCarregando(true);
        setErro(null);
        const [detalhes, dadosEspecie] = await Promise.all([
          fetchPokemonDetails(id),
          fetchPokemonSpecies(id),
        ]);

        if (!cancelado) {
          setPokemon(detalhes);
          setEspecie(dadosEspecie);
        }
      } catch {
        if (!cancelado) {
          setErro("Não foi possível carregar este Pokémon.");
        }
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregarPokemon();
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      cancelado = true;
    };
  }, [id]);

  if (carregando) {
    return <Loader texto="Carregando detalhes..." />;
  }

  if (erro || !pokemon) {
    return (
      <div className="details-page">
        <EmptyState emoji="⚠️" titulo="Pokémon não encontrado" descricao={erro} />
        <Link className="details-page__voltar-link" to="/"> ← Voltar para a Pokédex </Link>
      </div>
    );
  }

  const idAtual = pokemon.id;
  const temAnterior = idAtual > 1;
  const temProximo = idAtual < TOTAL_POKEMON;
  const imagem =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;
  const tipoPrincipal = pokemon.types[0]?.type.name;

  return (
    <main className="details-page" style={{ "--cor-tipo": corDoTipo(tipoPrincipal) }}>
      <button type="button" className="details-page__voltar" onClick={() => navigate(-1)}> ← Voltar </button>

      <div className="details-card">
        <header className="details-card__cabecalho">
          <div>
            <span className="details-card__numero">{formatarNumeroPokedex(idAtual)}</span>
            <h1 className="details-card__nome">{capitalizar(pokemon.name)}</h1>
            {especie && <p className="details-card__genero">{especie.genero}</p>}
          </div>
          <FavoriteButton pokemonId={idAtual} tamanho="grande" />
        </header>

        <div className="details-card__corpo">
          <div className="details-card__imagem-wrapper">
            {imagem && <img src={imagem} alt={pokemon.name} className="details-card__imagem" />}
            <div className="details-card__tipos">
              {pokemon.types.map(({ type }) => (
                <TypeBadge key={type.name} tipo={type.name} tamanho="grande" />
              ))}
            </div>
          </div>

          <div className="details-card__info">
            {especie && <p className="details-card__descricao">{especie.descricao}</p>}

            <div className="details-card__medidas">
              <div className="details-card__medida">
                <span className="details-card__medida-label">Altura</span>
                <span className="details-card__medida-valor">{pokemon.height / 10} m</span>
              </div>
              <div className="details-card__medida">
                <span className="details-card__medida-label">Peso</span>
                <span className="details-card__medida-valor">{pokemon.weight / 10} kg</span>
              </div>
              <div className="details-card__medida">
                <span className="details-card__medida-label">Habilidades</span>
                <span className="details-card__medida-valor">
                  {pokemon.abilities.map((a) => capitalizar(a.ability.name)).join(", ")}
                </span>
              </div>
            </div>

            <h2 className="details-card__subtitulo">Estatísticas base</h2>
            <div className="details-card__stats">
              {pokemon.stats.map((stat) => (
                <StatBar key={stat.stat.name} nome={stat.stat.name} valor={stat.base_stat} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <nav className="details-page__navegacao">
        {temAnterior ? (
          <Link to={`/pokemon/${idAtual - 1}`} className="details-page__nav-link">  ← {formatarNumeroPokedex(idAtual - 1)} </Link>
        ) : (
          <span />
        )}
        {temProximo && (
          <Link to={`/pokemon/${idAtual + 1}`} className="details-page__nav-link">  {formatarNumeroPokedex(idAtual + 1)} → </Link>
        )}
      </nav>
    </main>
  );
}

export default PokemonDetails;
