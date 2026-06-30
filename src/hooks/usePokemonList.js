import { useEffect, useMemo, useState } from "react";
import {
  fetchPokemonDetailsBatch,
  fetchPokemonNameList,
} from "../services/pokeApi";

const ITENS_POR_PAGINA = 20;

export function usePokemonList() {
  const [listaCompleta, setListaCompleta] = useState([]); // {id, name, url} dos 386
  const [pokemonVisiveis, setPokemonVisiveis] = useState([]); // detalhes completos já carregados
  const [quantidadeVisivel, setQuantidadeVisivel] = useState(ITENS_POR_PAGINA);
  const [termoBusca, setTermoBusca] = useState("");

  const [carregandoLista, setCarregandoLista] = useState(true);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarListaInicial() {
      try {
        setCarregandoLista(true);
        const lista = await fetchPokemonNameList();
        setListaCompleta(lista);
        setErro(null);
      } catch (erroRequisicao) {
        setErro(erroRequisicao.message);
      } finally {
        setCarregandoLista(false);
      }
    }

    carregarListaInicial();
  }, []);

  const listaFiltrada = useMemo(() => {
    const termo = termoBusca.trim().toLowerCase();
    if (!termo) return listaCompleta;

    return listaCompleta.filter((pokemon) => {
      const correspondeAoNome = pokemon.name.toLowerCase().includes(termo);
      const correspondeAoNumero = String(pokemon.id) === termo;
      return correspondeAoNome || correspondeAoNumero;
    });
  }, [listaCompleta, termoBusca]);

  useEffect(() => {
    if (listaFiltrada.length === 0) {
      setPokemonVisiveis([]);
      return;
    }

    async function carregarDetalhesVisiveis() {
      const fatiaAtual = listaFiltrada.slice(0, quantidadeVisivel);

      try {
        setCarregandoMais(true);
        const detalhes = await fetchPokemonDetailsBatch(
          fatiaAtual.map((pokemon) => pokemon.id)
        );
        setPokemonVisiveis(detalhes);
        setErro(null);
      } catch (erroRequisicao) {
        setErro(erroRequisicao.message);
      } finally {
        setCarregandoMais(false);
      }
    }

    carregarDetalhesVisiveis();
  }, [listaFiltrada, quantidadeVisivel]);

  function carregarMais() {
    setQuantidadeVisivel((quantidadeAtual) => quantidadeAtual + ITENS_POR_PAGINA);
  }

  function pesquisar(novoTermo) {
    setTermoBusca(novoTermo);
    setQuantidadeVisivel(ITENS_POR_PAGINA); 
  }

  const existemMaisPaginas = quantidadeVisivel < listaFiltrada.length;

  return {
    pokemonVisiveis,
    carregandoLista,
    carregandoMais,
    erro,
    termoBusca,
    pesquisar,
    carregarMais,
    existemMaisPaginas,
    totalEncontrado: listaFiltrada.length,
  };
}
