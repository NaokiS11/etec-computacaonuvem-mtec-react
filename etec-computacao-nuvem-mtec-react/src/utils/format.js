const numberFormat = new Intl.NumberFormat('pt-BR')

export const formatNumber = (value) =>
  typeof value === 'number' ? numberFormat.format(value) : '—'

export const formatList = (list) => (list && list.length ? list.join(', ') : '—')

// Remove acentos e caixa para comparar textos na busca.
export const normalizeText = (text) =>
  String(text ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

const REGION_PT = { Europe: 'Europa' }

const SUBREGION_PT = {
  'Northern Europe': 'Europa do Norte',
  'Southern Europe': 'Europa do Sul',
  'Western Europe': 'Europa Ocidental',
  'Eastern Europe': 'Europa Oriental',
  'Central Europe': 'Europa Central',
  'Southeast Europe': 'Sudeste Europeu',
  'Southeastern Europe': 'Sudeste Europeu',
  'Northwestern Europe': 'Noroeste Europeu',
}

export const translateRegion = (value) => REGION_PT[value] ?? value ?? '—'
export const translateSubregion = (value) => SUBREGION_PT[value] ?? value ?? '—'
