import CountryCard from './CountryCard.jsx'

export default function CountryGrid({ countries, onSelect }) {
  return (
    <ul className="grid">
      {countries.map((country) => (
        <CountryCard key={country.id} country={country} onSelect={onSelect} />
      ))}
    </ul>
  )
}
