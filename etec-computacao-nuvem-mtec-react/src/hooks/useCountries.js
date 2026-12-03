import { useCallback, useEffect, useState } from 'react'
import { fetchCountries } from '../services/countriesApi.js'
import { COUNTRY_CODES } from '../data/regions.js'

export function useCountries() {
  const [state, setState] = useState({ status: 'loading', countries: [], error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState({ status: 'loading', countries: [], error: '' })

    fetchCountries(COUNTRY_CODES, { signal: controller.signal })
      .then((countries) => setState({ status: 'success', countries, error: '' }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({
          status: 'error',
          countries: [],
          error: error.message || 'Não foi possível acessar a API.',
        })
      })

    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])

  return { ...state, reload }
}
