export const CORES_POR_TIPO = {
  normal: "#A6A87C",
  fire: "#EE8230",
  water: "#3E9FD8",
  electric: "#F4D23C",
  grass: "#62BB5D",
  ice: "#74CFC4",
  fighting: "#C55A4C",
  poison: "#A368B4",
  ground: "#D9B354",
  flying: "#8DA8DA",
  psychic: "#F9657B",
  bug: "#90C236",
  rock: "#C5B583",
  ghost: "#5C6BB2",
  dragon: "#0B6DC3",
  dark: "#5B5466",
  steel: "#5C92A8",
  fairy: "#EA9FE3",
};

export const NOME_TIPO_PT = {
  normal: "Normal",
  fire: "Fogo",
  water: "Água",
  electric: "Elétrico",
  grass: "Planta",
  ice: "Gelo",
  fighting: "Lutador",
  poison: "Veneno",
  ground: "Terrestre",
  flying: "Voador",
  psychic: "Psíquico",
  bug: "Inseto",
  rock: "Pedra",
  ghost: "Fantasma",
  dragon: "Dragão",
  dark: "Sombrio",
  steel: "Aço",
  fairy: "Fada",
};

export function corDoTipo(tipo) {
  return CORES_POR_TIPO[tipo] ?? "#888888";
}

export function nomeTipoEmPortugues(tipo) {
  return NOME_TIPO_PT[tipo] ?? tipo;
}

export function capitalizar(texto = "") {
  return texto
    .split("-")
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join(" ");
}

export function formatarNumeroPokedex(id) {
  return `Nº ${String(id).padStart(3, "0")}`;
}

export function nomeTraduzidoDoStat(statName) {
  const nomes = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    "special-attack": "Ataque Esp.",
    "special-defense": "Defesa Esp.",
    speed: "Velocidade",
  };
  return nomes[statName] ?? statName;
}
