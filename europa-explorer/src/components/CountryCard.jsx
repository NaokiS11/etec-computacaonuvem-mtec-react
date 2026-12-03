import { Link } from 'react-router-dom'

export default function CountryCard({ country }) {
  return (
    <Link to={`/pais/${country.code}`} className="card">
      <img src={country.flag} alt={`Bandeira de ${country.name}`} loading="lazy" />
      <div className="card-body">
        <h3>{country.name}</h3>
        <span className="tag">{country.region}</span>
      </div>
    </Link>
  )
}
