import "./Loader.css";

function Loader({ texto = "Carregando Pokémon..." }) {
  return (
    <div className="loader">
      <span className="loader__bola" aria-hidden="true" />
      <p className="loader__texto">{texto}</p>
    </div>
  );
}

export default Loader;
