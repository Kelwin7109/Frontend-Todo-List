import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useSummary() {
  return useAsync(taskService.summary)
}

export { useSummary }
