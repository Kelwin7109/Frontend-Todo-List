import { useState } from 'react'
import { taskService } from '../services/taskService'

function useCreateTask(onSuccess) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function createTask(data) {
    setLoading(true)
    setError(null)

    try {
      const newTask = await taskService.create(data)
      onSuccess?.(newTask)
      return newTask
    } catch (e) {
      setError(e)
      throw e
    } finally {
      setLoading(false)
    }
  }

  return { createTask, loading, error }
}

export { useCreateTask }
