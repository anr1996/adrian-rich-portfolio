import { useEffect, useState } from 'react'
import { getJson } from './client.ts'

export type ApiResult<T> = 
| { status: 'loading' }
| { status: 'success'; data: T }
| { status: 'error'; error: Error }

interface Settled<T> {
  path: string
  result: ApiResult<T>
}

export function useApi<T>(path: string): ApiResult<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    getJson<T>(path, controller.signal)
      .then((data) => {
        setSettled({ path, result: {status: 'success', data} })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        const asError = error instanceof Error ? error : new Error(String(error))
        setSettled({ path, result: { status: 'error', error: asError } })
      })

    return () => controller.abort()
  }, [path])

  if (settled === null || settled.path !== path) {
    return { status: 'loading'}
  }
  return settled.result
}
