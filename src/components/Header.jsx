import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { useFavorites } from "../context/FavoritesContext";
import "./Header.css";

function Header() {
  const { favoritos } = useFavorites();

  return (
    <header className="header">
      <div className="header__conteudo">
        <NavLink to="/" className="header__marca">
          <span className="header__luzes" aria-hidden="true">
            <span className="header__luz header__luz--principal" />
            <span className="header__luz" />
            <span className="header__luz" />
          </span>
          <span className="header__titulo">Pokédex</span>
        </NavLink>

        <nav className="header__nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `header__link ${isActive ? "header__link--ativo" : ""}`
            }
            end
          >
            Pokémon
          </NavLink>
          <NavLink
            to="/favoritos"
            className={({ isActive }) =>
              `header__link ${isActive ? "header__link--ativo" : ""}`
            }
          >
            Favoritos
            {favoritos.length > 0 && (
              <span className="header__contador">{favoritos.length}</span>
            )}
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export default Header;
