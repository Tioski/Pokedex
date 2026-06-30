import "./SearchBar.css";

function SearchBar({ valor, aoMudar }) {
  return (
    <div className="search-bar">
      <svg className="search-bar__icone" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <line
          x1="20"
          y1="20"
          x2="15.8"
          y2="15.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <input
        type="text"
        className="search-bar__input"
        placeholder="Buscar por nome ou número (ex: pikachu ou 25)"
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value)}
        aria-label="Buscar Pokémon por nome ou número"
      />
      {valor && (
        <button
          type="button"
          className="search-bar__limpar"
          onClick={() => aoMudar("")}
          aria-label="Limpar busca"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
