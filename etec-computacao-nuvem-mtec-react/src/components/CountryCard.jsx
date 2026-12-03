import { REGION_BY_ID } from '../data/regions.js'

export default function CountryCard({ country, onSelect }) {
  const region = REGION_BY_ID[country.regionId]

  return (
    <li>
      <button
        type="button"
        className="card"
        style={{ '--hue': region?.hue ?? 220 }}
        onClick={() => onSelect(country)}
        aria-haspopup="dialog"
      >
        <img
          className="card__flag"
          src={country.flag}
          alt={country.flagAlt}
          loading="lazy"
        />
        <span className="card__body">
          <span className="card__name">{country.name}</span>
          <span className="card__region">
            <span className="dot" aria-hidden="true" />
            {region?.label ?? country.subregion}
          </span>
        </span>
      </button>
    </li>
  )
}
