const BASE_URL = "https://pokeapi.co/api/v2";

export const TOTAL_POKEMON = 386;

export function extractIdFromUrl(url) {
  const partes = url.split("/").filter(Boolean);
  return Number(partes[partes.length - 1]);
}

export async function fetchPokemonNameList() {
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${TOTAL_POKEMON}&offset=0`
  );

  if (!response.ok) {
    throw new Error("Não foi possível carregar a lista de Pokémon.");
  }

  const data = await response.json();

  return data.results.map((pokemon) => ({
    name: pokemon.name,
    url: pokemon.url,
    id: extractIdFromUrl(pokemon.url),
  }));
}

export async function fetchPokemonDetails(idOrName) {
  const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);

  if (!response.ok) {
    throw new Error(`Pokémon "${idOrName}" não encontrado.`);
  }

  return response.json();
}

export async function fetchPokemonDetailsBatch(idsOuNomes) {
  const resultados = await Promise.all(
    idsOuNomes.map((item) => fetchPokemonDetails(item))
  );
  return resultados;
}

export async function fetchPokemonSpecies(idOrName) {
  const response = await fetch(`${BASE_URL}/pokemon-species/${idOrName}`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar a descrição do Pokémon.");
  }

  const data = await response.json();

  const entradaEmPortugues = data.flavor_text_entries.find(
    (entry) => entry.language.name === "pt" || entry.language.name === "pt-BR"
  );
  const entradaEmIngles = data.flavor_text_entries.find(
    (entry) => entry.language.name === "en"
  );

  const flavorText = entradaEmPortugues || entradaEmIngles;

  return {
    descricao: flavorText
      ? flavorText.flavor_text.replace(/\f|\n/g, " ")
      : "Descrição não disponível.",
    genero:
      data.genera.find((g) => g.language.name === "en")?.genus ??
      "Pokémon",
  };
}
