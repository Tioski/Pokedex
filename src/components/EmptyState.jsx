import "./EmptyState.css";

function EmptyState({ titulo, descricao, emoji = "🔍" }) {
  return (
    <div className="empty-state">
      <span className="empty-state__emoji" aria-hidden="true">
        {emoji}
      </span>
      <h3 className="empty-state__titulo">{titulo}</h3>
      {descricao && <p className="empty-state__descricao">{descricao}</p>}
    </div>
  );
}

export default EmptyState;
