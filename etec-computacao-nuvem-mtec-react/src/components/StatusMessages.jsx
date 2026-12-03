export function LoadingGrid() {
  return (
    <ul className="grid" aria-busy="true" aria-label="Carregando países">
      {Array.from({ length: 12 }, (_, i) => (
        <li key={i} className="skeleton" aria-hidden="true" />
      ))}
    </ul>
  )
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="message" role="alert">
      <h2 className="message__title">Não foi possível carregar os países</h2>
      <p className="message__text">{message} Verifique sua conexão e tente de novo.</p>
      <button type="button" className="button" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  )
}

export function EmptyMessage({ onClear }) {
  return (
    <div className="message">
      <h2 className="message__title">Nenhum país encontrado</h2>
      <p className="message__text">
        Altere o texto da busca ou escolha outra região.
      </p>
      <button type="button" className="button" onClick={onClear}>
        Limpar busca e filtro
      </button>
    </div>
  )
}
