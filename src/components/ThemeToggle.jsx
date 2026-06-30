import { useTheme } from "../context/ThemeContext";
import "./ThemeToggle.css";

function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const escuro = tema === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={alternarTema}
      aria-label={escuro ? "Ativar tema claro" : "Ativar tema escuro"}
      title={escuro ? "Ativar tema claro" : "Ativar tema escuro"}
    >
      <span className="theme-toggle__icone">{escuro ? "☀️" : "🌙"}</span>
    </button>
  );
}

export default ThemeToggle;
