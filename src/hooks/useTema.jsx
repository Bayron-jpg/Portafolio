import { useCallback, useEffect, useState } from 'react'

export function useTema() {
  const [modoClaro, setModoClaro] = useState(
    () => window.localStorage.getItem('modoClaro') === 'true',
  )

  useEffect(() => {
    document.documentElement.dataset.tema = modoClaro ? 'claro' : 'oscuro'
    window.localStorage.setItem('modoClaro', String(modoClaro))
  }, [modoClaro])

  const alternarTema = useCallback(() => {
    setModoClaro((actual) => !actual)
  }, [])

  return { modoClaro, alternarTema }
}
