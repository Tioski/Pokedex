import { corDoTipo, nomeTipoEmPortugues } from "../utils/pokemonUtils";
import "./TypeBadge.css";

function TypeBadge({ tipo, tamanho = "normal" }) {
  return (
    <span
      className={`type-badge type-badge--${tamanho}`}
      style={{ backgroundColor: corDoTipo(tipo) }}
    >
      {nomeTipoEmPortugues(tipo)}
    </span>
  );
}

export default TypeBadge;
