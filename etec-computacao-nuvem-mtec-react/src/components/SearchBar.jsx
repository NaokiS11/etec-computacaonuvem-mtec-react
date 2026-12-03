export default function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label className="search__label" htmlFor="search">
        Buscar país
      </label>
      <input
        id="search"
        className="search__input"
        type="search"
        placeholder="Digite um nome, como Portugal ou Alemanha"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </div>
  )
}
