import { REGIONS } from '../api.js'

export default function Filters({ search, onSearch, region, onRegion }) {
  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Buscar país por nome…"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select value={region} onChange={(e) => onRegion(e.target.value)}>
        <option value="">Todas as regiões</option>
        {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
      </select>
    </div>
  )
}
