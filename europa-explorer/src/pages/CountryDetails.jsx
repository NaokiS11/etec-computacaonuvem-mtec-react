import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCountry } from '../api.js'

const nf = new Intl.NumberFormat('pt-BR')
const list = (a) => (a?.length ? a.join(', ') : '—')

export default function CountryDetails() {
  const { codigo } = useParams()
  const [country, setCountry] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setCountry(null)
    setError('')
    getCountry(codigo).then(setCountry).catch((e) => setError(e.message))
  }, [codigo])

  const fields = country && [
    ['Região', country.region],
    ['População', country.population != null ? `${nf.format(country.population)} habitantes` : '—'],
    ['Capital', list(country.capitals)],
    ['Idiomas', list(country.languages)],
    ['Moeda', list(country.currencies)],
    ['Área territorial', country.area != null ? `${nf.format(country.area)} km²` : '—'],
    ['Fuso horário', list(country.timezones)],
  ]

  return (
    <>
      <Link to="/" className="back">← Voltar à listagem</Link>
      {error && <p className="state error">{error}</p>}
      {!country && !error && <p className="state">Carregando…</p>}
      {country && (
        <article className="details">
          <img src={country.flag} alt={`Bandeira de ${country.name}`} />
          <div>
            <h1>{country.name}</h1>
            <p className="official">{country.official}</p>
            <dl>
              {fields.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </article>
      )}
    </>
  )
}
