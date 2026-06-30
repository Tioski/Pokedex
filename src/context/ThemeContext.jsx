import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const CHAVE_LOCAL_STORAGE = "pokedex:tema";

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => {
    const temaSalvo = localStorage.getItem(CHAVE_LOCAL_STORAGE);
    if (temaSalvo) return temaSalvo;

    // Se o usuário nunca escolheu um tema, respeita a preferência do sistema.
    const prefereEscuro = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefereEscuro ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", tema);
    localStorage.setItem(CHAVE_LOCAL_STORAGE, tema);
  }, [tema]);

  function alternarTema() {
    setTema((temaAtual) => (temaAtual === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const contexto = useContext(ThemeContext);
  if (!contexto) {
    throw new Error("useTheme precisa ser usado dentro de um ThemeProvider");
  }
  return contexto;
}
