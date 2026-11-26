import { useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { PageStateBoundary } from '../components/PageStateBoundary'
import { TaskFilters } from '../components/TaskFilters'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import styles from '../styles/pages/TasksPage.module.css'

const INITIAL_FILTERS = {
  search: '',
  status: 'all',
  priority: 'all',
  sortBy: 'recent',
}
const TASKS_PER_PAGE = 20

function TasksPage() {
  const [filters, setFilters] = useState(INITIAL_FILTERS)
  const [limit, setLimit] = useState(TASKS_PER_PAGE)
  const { data: tasks, total, loading, error, reload } = useTasks({ ...filters, limit })

  function handleFilterChange(patch) {
    setFilters((current) => ({ ...current, ...patch }))
    setLimit(TASKS_PER_PAGE)
  }

  const hasActiveFilter =
    filters.search.trim().length >= 3 ||
    filters.status !== 'all' ||
    filters.priority !== 'all'

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.title}>Organize suas tarefas</h1>
        <p className={styles.subtitle}>Mantenha sua produtividade em dia</p>
      </div>

      <Card className={styles.card}>
        <TaskForm onSave={reload} />
      </Card>

      <Card className={styles.card}>
        <TaskFilters filters={filters} onChangeFilters={handleFilterChange} />
      </Card>

      <PageStateBoundary
        loading={loading}
        error={error}
        onRetry={reload}
        loadingMessage="Carregando tarefas..."
      >
        <TaskList
          tasks={tasks ?? []}
          hasActiveFilter={hasActiveFilter}
          onChange={reload}
        />
        {tasks?.length > 0 ? (
          <div className={styles.pagination}>
            <span>Mostrando {tasks.length} de {total} tarefas</span>
            {tasks.length < total ? (
              <Button variant="ghost" onClick={() => setLimit((current) => current + TASKS_PER_PAGE)}>
                Carregar mais
              </Button>
            ) : null}
          </div>
        ) : null}
      </PageStateBoundary>
    </div>
  )
}

export { TasksPage }
