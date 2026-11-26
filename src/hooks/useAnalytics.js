import { useCallback } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useAnalytics(days = 7) {
  const fetchAnalytics = useCallback(() => taskService.analytics(days), [days])
  return useAsync(fetchAnalytics)
}

export { useAnalytics }
