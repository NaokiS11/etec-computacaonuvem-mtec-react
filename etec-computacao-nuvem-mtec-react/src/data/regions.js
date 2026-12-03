// Agrupamento editorial por região histórico-geográfica.
// A API REST Countries só informa sub-regiões da ONU (ex.: "Southern Europe"),
// então esta tabela apenas associa o código do país (cca3) a um rótulo de região.
// Todos os dados do país (nome, bandeira, população etc.) vêm da API.

export const REGIONS = [
  { id: 'iberica', label: 'Península Ibérica', hue: 45 },
  { id: 'italica', label: 'Península Itálica', hue: 330 },
  { id: 'balcanica', label: 'Península Balcânica', hue: 10 },
  { id: 'ocidental', label: 'Europa Ocidental', hue: 215 },
  { id: 'central', label: 'Europa Central', hue: 270 },
  { id: 'britanicas', label: 'Ilhas Britânicas', hue: 130 },
  { id: 'escandinavia', label: 'Escandinávia', hue: 185 },
]

export const COUNTRY_REGION = {
  PRT: 'iberica',
  ESP: 'iberica',
  ITA: 'italica',
  GRC: 'balcanica',
  HRV: 'balcanica',
  FRA: 'ocidental',
  NLD: 'ocidental',
  BEL: 'ocidental',
  DEU: 'central',
  AUT: 'central',
  CHE: 'central',
  CZE: 'central',
  POL: 'central',
  HUN: 'central',
  GBR: 'britanicas',
  IRL: 'britanicas',
  SWE: 'escandinavia',
  NOR: 'escandinavia',
  DNK: 'escandinavia',
}

export const COUNTRY_CODES = Object.keys(COUNTRY_REGION)

export const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r]))
