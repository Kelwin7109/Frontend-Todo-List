import { useState } from 'react'
import { taskService } from '../services/taskService'

function useDeleteTask(onSuccess) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function deleteTask(id) {
    setLoading(true)
    setError(null)

    try {
      await taskService.remove(id)
      onSuccess?.()
    } catch (e) {
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }

  return { deleteTask, loading, error }
}

export { useDeleteTask }