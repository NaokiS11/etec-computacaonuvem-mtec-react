import { useEffect, useMemo, useState } from 'react'
import { getEuropeanCountries } from '../api.js'
import CountryCard from '../components/CountryCard.jsx'
import Filters from '../components/Filters.jsx'

const normalizeText = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Home() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')

  useEffect(() => {
    getEuropeanCountries()
      .then(setCountries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const visible = useMemo(
    () => countries.filter((c) =>
      normalizeText(c.name).includes(normalizeText(search.trim())) && (!region || c.region === region)),
    [countries, search, region]
  )

  return (
    <>
      <h1>Países da Europa</h1>
      <Filters search={search} onSearch={setSearch} region={region} onRegion={setRegion} />
      {loading && <p className="state">Carregando países…</p>}
      {error && <p className="state error">{error}</p>}
      {!loading && !error && visible.length === 0 && <p className="state">Nenhum país encontrado.</p>}
      <div className="grid">
        {visible.map((c) => <CountryCard key={c.code} country={c} />)}
      </div>
    </>
  )
}
