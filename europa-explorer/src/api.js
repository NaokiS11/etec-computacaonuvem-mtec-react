const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const KEY = import.meta.env.VITE_API_KEY
const isV5 = /\/v5(\/|$)/.test(BASE)

// Países exibidos (código ISO alpha-2) e a região geográfica/histórica de cada um.
export const EUROPE = {
  PT: 'Península Ibérica', ES: 'Península Ibérica',
  IT: 'Península Itálica', GR: 'Península Balcânica', RS: 'Península Balcânica',
  FR: 'Europa Ocidental', BE: 'Europa Ocidental', NL: 'Europa Ocidental',
  DE: 'Europa Central', AT: 'Europa Central', PL: 'Europa Central', CZ: 'Europa Central',
  SE: 'Escandinávia', NO: 'Escandinávia', DK: 'Escandinávia',
  IE: 'Ilhas Britânicas', GB: 'Ilhas Britânicas',
  UA: 'Europa Oriental',
}
export const REGIONS = [...new Set(Object.values(EUROPE))]

const pick = (v) => (Array.isArray(v) ? v : v ? [v] : [])
const txt = (x) => (typeof x === 'string' ? x : x?.name ?? x?.common ?? '')
const money = (c) => `${c.name}${c.symbol ? ` (${c.symbol})` : ''}`

// Aceita o formato da v5 e o da v3.1 e devolve sempre o mesmo objeto.
function normalize(r) {
  const code = r.codes?.alpha_2 ?? r.cca2
  const langs = Array.isArray(r.languages) ? r.languages.map(txt) : Object.values(r.languages ?? {})
  const curs = Array.isArray(r.currencies) ? r.currencies.map(money) : Object.values(r.currencies ?? {}).map(money)
  return {
    code,
    name: r.names?.common ?? r.name?.common,
    official: r.names?.official ?? r.name?.official,
    flag: r.flag?.url_svg ?? r.flag?.url_png ?? r.flags?.svg ?? r.flags?.png,
    region: EUROPE[code] ?? r.subregion ?? r.region,
    population: r.population,
    area: r.area?.kilometers ?? r.area,
    capitals: pick(r.capitals ?? r.capital).map(txt).filter(Boolean),
    languages: langs.filter(Boolean),
    currencies: curs.filter(Boolean),
    timezones: pick(r.timezones),
  }
}

const cache = new Map()

export async function getCountry(code) {
  code = code.toUpperCase()
  if (cache.has(code)) return cache.get(code)
  if (!BASE) throw new Error('Defina VITE_API_URL no arquivo .env')
  const url = `${BASE}${isV5 ? '/codes.alpha_2/' : '/alpha/'}${code}`
  const res = await fetch(url, { headers: KEY ? { Authorization: `Bearer ${KEY}` } : {} })
  const body = await res.json().catch(() => null)
  if (!res.ok) {
    const msg = body?.errors?.[0]?.message ?? body?.message ?? `HTTP ${res.status}`
    throw new Error(`Erro da API: ${msg}`)
  }
  const data = body?.data?.objects ?? body?.data ?? body
  const rec = Array.isArray(data) ? data[0] : data?.object ?? data
  if (!rec) throw new Error('Resposta vazia da API')
  const country = normalize(rec)
  cache.set(code, country)
  return country
}

export async function getEuropeanCountries() {
  const results = await Promise.allSettled(Object.keys(EUROPE).map(getCountry))
  const ok = results.filter((r) => r.status === 'fulfilled').map((r) => r.value)
  if (!ok.length) throw results[0].reason
  return ok.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}
