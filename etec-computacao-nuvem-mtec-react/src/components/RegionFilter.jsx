import { REGIONS } from '../data/regions.js'

export default function RegionFilter({ selected, onSelect, available }) {
  return (
    <div className="filter" role="group" aria-label="Filtrar por região">
      <button
        type="button"
        className="chip"
        aria-pressed={selected === 'all'}
        onClick={() => onSelect('all')}
      >
        Todas
      </button>
      {REGIONS.filter((region) => available.has(region.id)).map((region) => (
        <button
          key={region.id}
          type="button"
          className="chip"
          style={{ '--hue': region.hue }}
          aria-pressed={selected === region.id}
          onClick={() => onSelect(region.id)}
        >
          <span className="dot" aria-hidden="true" />
          {region.label}
        </button>
      ))}
    </div>
  )
}
