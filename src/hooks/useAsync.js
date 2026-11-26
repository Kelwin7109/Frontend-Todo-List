import { useEffect, useState } from 'react'

function useAsync(asyncFunction, immediate = true) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {

 
    if (!immediate) return

    let cancelled = false

    // Inicializa o estado assincronamente ou antes de disparar
    
    

    setLoading(true)
    setError(null)
    asyncFunction()
      .then((result) => {
        if (!cancelled) {
          setData(result)
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setError(e)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [asyncFunction, immediate, reloadCount])

  function reload() {
    setReloadCount((count) => count + 1)
  }

  return { data, loading, error, reload }
}

export { useAsync }
