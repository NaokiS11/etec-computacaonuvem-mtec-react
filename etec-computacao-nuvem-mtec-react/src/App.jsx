import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import RegionFilter from './components/RegionFilter.jsx'
import CountryGrid from './components/CountryGrid.jsx'
import CountryModal from './components/CountryModal.jsx'
import { EmptyMessage, ErrorMessage, LoadingGrid } from './components/StatusMessages.jsx'
import { useCountries } from './hooks/useCountries.js'
import { normalizeText } from './utils/format.js'

export default function App() {
  const { status, countries, error, reload } = useCountries()
  const [query, setQuery] = useState('')
  const [regionId, setRegionId] = useState('all')
  const [selected, setSelected] = useState(null)

  const availableRegions = useMemo(
    () => new Set(countries.map((country) => country.regionId)),
    [countries],
  )

  const filtered = useMemo(() => {
    const term = normalizeText(query)
    return countries.filter((country) => {
      const matchesRegion = regionId === 'all' || country.regionId === regionId
      const matchesName =
        !term ||
        [country.name, country.nameEn, country.officialName, country.officialNameEn].some(
          (name) => normalizeText(name).includes(term),
        )
      return matchesRegion && matchesName
    })
  }, [countries, query, regionId])

  const clearFilters = () => {
    setQuery('')
    setRegionId('all')
  }

  return (
    <div className="page">
      <Header />

      <main>
        {status === 'success' && (
          <section className="controls" aria-label="Busca e filtros">
            <SearchBar value={query} onChange={setQuery} />
            <RegionFilter
              selected={regionId}
              onSelect={setRegionId}
              available={availableRegions}
            />
            <p className="count" aria-live="polite">
              {filtered.length} de {countries.length} países
            </p>
          </section>
        )}

        {status === 'loading' && <LoadingGrid />}
        {status === 'error' && <ErrorMessage message={error} onRetry={reload} />}
        {status === 'success' && filtered.length === 0 && (
          <EmptyMessage onClear={clearFilters} />
        )}
        {status === 'success' && filtered.length > 0 && (
          <CountryGrid countries={filtered} onSelect={setSelected} />
        )}
      </main>

      <footer className="footer">
        Dados fornecidos pela{' '}
        <a href="https://restcountries.com" target="_blank" rel="noreferrer">
          API REST Countries
        </a>
        . O agrupamento por região histórica é um critério editorial do projeto.
      </footer>

      {selected && <CountryModal country={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
