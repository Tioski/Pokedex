import { nomeTraduzidoDoStat } from "../utils/pokemonUtils";
import "./StatBar.css";

const VALOR_MAXIMO_REFERENCIA = 180;

function StatBar({ nome, valor }) {
  const porcentagem = Math.min(100, (valor / VALOR_MAXIMO_REFERENCIA) * 100);

  return (
    <div className="stat-bar">
      <span className="stat-bar__nome">{nomeTraduzidoDoStat(nome)}</span>
      <div className="stat-bar__trilha">
        <div
          className="stat-bar__preenchimento"
          style={{ width: `${porcentagem}%` }}
        />
      </div>
      <span className="stat-bar__valor">{valor}</span>
    </div>
  );
}

export default StatBar;
