import { useEffect, useRef } from 'react'
import { REGION_BY_ID } from '../data/regions.js'
import { formatList, formatNumber } from '../utils/format.js'

export default function CountryModal({ country, onClose }) {
  const dialogRef = useRef(null)
  const region = REGION_BY_ID[country.regionId]

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  // Clique fora do conteúdo (no fundo escurecido) fecha o popup.
  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) dialogRef.current.close()
  }

  const details = [
    ['Região', country.region],
    ['Sub-região (ONU)', country.subregion],
    ['Região histórica', region?.label ?? '—'],
    ['Capital', formatList(country.capitals)],
    ['População', `${formatNumber(country.population)} habitantes`],
    ['Área territorial', `${formatNumber(country.area)} km²`],
    ['Idiomas', formatList(country.languages)],
    ['Moeda', formatList(country.currencies)],
  ]

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      style={{ '--hue': region?.hue ?? 220 }}
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="modal__content">
        <img className="modal__flag" src={country.flag} alt={country.flagAlt} />
        <div className="modal__body">
          <h2 id="modal-title" className="modal__title">
            {country.name}
          </h2>
          <p className="modal__official">{country.officialName}</p>

          <dl className="details">
            {details.map(([label, value]) => (
              <div key={label} className="details__row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            className="button"
            onClick={() => dialogRef.current.close()}
          >
            Voltar à listagem
          </button>
        </div>
      </div>
    </dialog>
  )
}
