import "./LoadMoreButton.css";

function LoadMoreButton({ aoClicar, carregando }) {
  return (
    <button
      type="button"
      className="load-more-button"
      onClick={aoClicar}
      disabled={carregando}
    >
      {carregando ? "Carregando..." : "Carregar mais"}
    </button>
  );
}

export default LoadMoreButton;
