import { useState } from 'react'
import { taskService } from '../services/taskService'

function useUpdateTask(onSuccess) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function updateTask(id, partialData) {
    setLoading(true)
    setError(null)

    try {
      const updated = await taskService.update(id, partialData)
      onSuccess?.(updated)
      return updated
    } catch (e) {
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }

  return { updateTask, loading, error }
}

export { useUpdateTask }