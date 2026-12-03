import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CountryDetails from './pages/CountryDetails.jsx'

export default function App() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">🌍 Explorador da Europa</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pais/:codigo" element={<CountryDetails />} />
          <Route path="*" element={<p className="state">Página não encontrada. <Link to="/">Voltar</Link></p>} />
        </Routes>
      </main>
    </>
  )
}
