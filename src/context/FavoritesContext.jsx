import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

const CHAVE_LOCAL_STORAGE = "pokedex:favoritos";

export function FavoritesProvider({ children }) {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const salvos = localStorage.getItem(CHAVE_LOCAL_STORAGE);
      return salvos ? JSON.parse(salvos) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CHAVE_LOCAL_STORAGE, JSON.stringify(favoritos));
  }, [favoritos]);

  function alternarFavorito(id) {
    setFavoritos((favoritosAtuais) =>
      favoritosAtuais.includes(id)
        ? favoritosAtuais.filter((favoritoId) => favoritoId !== id)
        : [...favoritosAtuais, id]
    );
  }

  function ehFavorito(id) {
    return favoritos.includes(id);
  }

  return (
    <FavoritesContext.Provider
      value={{ favoritos, alternarFavorito, ehFavorito }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const contexto = useContext(FavoritesContext);
  if (!contexto) {
    throw new Error(
      "useFavorites precisa ser usado dentro de um FavoritesProvider"
    );
  }
  return contexto;
}
