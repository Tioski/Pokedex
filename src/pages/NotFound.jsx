import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <EmptyState emoji="🧭" titulo="Página não encontrada" descricao="O endereço acessado não existe nesta Pokédex." />
      <Link className="not-found-page__link" to="/"> ← Voltar para a Pokédex </Link>
    </main>
  );
}

export default NotFound;
