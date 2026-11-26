import { useCallback } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filters = {}) {
  const { search = '', status = 'all', priority = 'all', sortBy = 'recent', limit } = filters
  const effectiveSearch = search.trim().length >= 3 ? search.trim() : ''
  const fetchTasks = useCallback(
    () => taskService.list({ search: effectiveSearch, status, priority, sortBy, limit }),
    [effectiveSearch, status, priority, sortBy, limit],
  )
  const { data, ...state } = useAsync(fetchTasks)
  return { ...state, data: data?.items ?? null, total: data?.total ?? 0 }
}

export { useTasks }
