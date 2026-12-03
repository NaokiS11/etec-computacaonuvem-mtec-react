import { COUNTRY_REGION } from '../data/regions.js'
import { translateRegion, translateSubregion } from '../utils/format.js'

// Variável de ambiente opcional (ver README). Padrão: API pública oficial.
const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://restcountries.com/v3.1'
).replace(/\/$/, '')

// A API aceita no máximo 10 campos por requisição (parâmetro `fields`).
// Como o app usa 11 campos, os dados são pedidos em dois grupos e unidos pelo código do país.
const FIELDS_BASIC = ['cca3', 'name', 'translations', 'flags', 'capital', 'population']
const FIELDS_EXTRA = ['cca3', 'region', 'subregion', 'area', 'languages', 'currencies']

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function normalizeCountry(raw) {
  const pt = raw.translations?.por
  return {
    id: raw.cca3,
    name: pt?.common || raw.name?.common,
    nameEn: raw.name?.common,
    officialName: pt?.official || raw.name?.official,
    officialNameEn: raw.name?.official,
    flag: raw.flags?.svg || raw.flags?.png,
    flagAlt: raw.flags?.alt || `Bandeira de ${pt?.common || raw.name?.common}`,
    regionId: COUNTRY_REGION[raw.cca3],
    region: translateRegion(raw.region),
    subregion: translateSubregion(raw.subregion),
    capitals: raw.capital ?? [],
    population: raw.population,
    area: raw.area,
    languages: Object.values(raw.languages ?? {}),
    currencies: Object.values(raw.currencies ?? {}).map((c) =>
      c.symbol ? `${c.name} (${c.symbol})` : c.name,
    ),
  }
}

async function request(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`A API respondeu com status ${response.status}.`)
  }
  return response.json()
}

async function requestWithRetry(url, signal) {
  try {
    return await request(url, signal)
  } catch (error) {
    if (error.name === 'AbortError') throw error
    // Uma nova tentativa ajuda quando a API pública oscila.
    await wait(800)
    return request(url, signal)
  }
}

export async function fetchCountries(codes, { signal } = {}) {
  const build = (fields) =>
    `${BASE_URL}/alpha?codes=${codes.join(',')}&fields=${fields.join(',')}`

  const [basic, extra] = await Promise.all([
    requestWithRetry(build(FIELDS_BASIC), signal),
    requestWithRetry(build(FIELDS_EXTRA), signal),
  ])

  const extraByCode = new Map(extra.map((item) => [item.cca3, item]))

  return basic
    .map((item) => normalizeCountry({ ...item, ...extraByCode.get(item.cca3) }))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
}