# Pokédex React — Kanto, Johto e Hoenn

Projeto de Pokédex feito em **React + Vite (JavaScript puro, sem TypeScript)**, consumindo a [PokeAPI](https://pokeapi.co). Lista os 386 Pokémon das três primeiras gerações, com busca, favoritos persistentes e tema claro/escuro.

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

Outros comandos úteis:

```bash
npm run build     # gera a versão de produção em /dist
npm run preview   # serve a build de produção localmente
npm run lint       # roda o oxlint
```

## Funcionalidades

- **Página inicial** com os 386 Pokémon (gerações 1 a 3), carregados em lotes de 20.
- **Botão "Carregar mais"** para paginar o restante da lista.
- **Busca por nome ou número** da Pokédex, em tempo real.
- **Cards** com imagem oficial, número, nome e tipos (com cor própria por tipo).
- **Tela de detalhes** (`/pokemon/:id`) com descrição, altura, peso, habilidades, estatísticas base (barras) e navegação para o Pokémon anterior/próximo.
- **Favoritos**: clique no coração salva o Pokémon no `localStorage`; página `/favoritos` lista os salvos.
- **Tema claro/escuro**, também salvo no `localStorage` (e respeita a preferência do sistema operacional na primeira visita).

## Estrutura do projeto

```
src/
├─ components/        # Peças reutilizáveis (Card, Header, SearchBar, StatBar, etc.)
├─ pages/              # Telas ligadas às rotas (Home, PokemonDetails, Favorites, NotFound)
├─ context/            # ThemeContext e FavoritesContext (estado global + localStorage)
├─ hooks/              # usePokemonList: lógica de busca/paginação isolada da UI
├─ services/           # pokeApi.js: todas as chamadas fetch à PokeAPI
└─ utils/              # Funções auxiliares (cores por tipo, formatação de texto)
```

## Onde estão os conceitos pedidos

| Conceito              | Onde aparece |
|------------------------|--------------|
| **Componentes**        | Toda a pasta `components/` e `pages/` — composição de Header, Card, Grid, StatBar, etc. |
| **`useState`**         | Estado de busca, paginação e dados carregados em `usePokemonList.js`; estado de tema e favoritos em `context/`; estado local de `PokemonDetails.jsx` e `Favorites.jsx`. |
| **`useEffect`**        | Busca da lista inicial e dos detalhes visíveis (`usePokemonList.js`); busca dos dados ao trocar de Pokémon na tela de detalhes (`PokemonDetails.jsx`); sincronização de tema/favoritos com o `localStorage` (`context/`). |
| **Consumo de API**     | `services/pokeApi.js` concentra todas as chamadas `fetch` à PokeAPI (lista, detalhes, espécie/descrição). |
| **Hooks customizados** | `usePokemonList`, `useTheme`, `useFavorites` — mostra reaproveitamento de lógica entre componentes. |
| **Roteamento**         | `react-router-dom`: `/`, `/pokemon/:id`, `/favoritos`, e rota 404. |
| **Persistência local** | `localStorage` para tema e lista de favoritos (contextos em `src/context`). |

## Sobre a API

Usamos a [PokeAPI](https://pokeapi.co/docs/v2), pública e gratuita, sem necessidade de chave de acesso. O projeto busca primeiro uma lista "leve" (nome + número) dos 386 Pokémon e, em seguida, busca os detalhes completos (imagem, tipos, estatísticas) apenas dos Pokémon que estão visíveis na tela — isso evita 386 requisições de uma vez só e deixa o carregamento mais rápido.
