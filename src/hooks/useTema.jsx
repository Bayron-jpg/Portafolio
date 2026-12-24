import { useCallback, useEffect, useState } from 'react'

export function useTema() {
  const [modoClaro, setModoClaro] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.tema = modoClaro ? 'claro' : 'oscuro'
  }, [modoClaro])

  const alternarTema = useCallback(() => {
    setModoClaro((actual) => !actual)
  }, [])

  return { modoClaro, alternarTema }
}
