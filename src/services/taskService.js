import { request, requestPaginated } from './httpClient'

const MAX_LIMIT = 1000
const PRIORITY_TO_API = { low: 'baixa', medium: 'media', high: 'alta', urgent: 'urgente' }
const PRIORITY_FROM_API = Object.fromEntries(
  Object.entries(PRIORITY_TO_API).map(([front, api]) => [api, front]),
)
const STATUS_TO_API = { pending: 'pendente', completed: 'concluida' }
const STATUS_FROM_API = Object.fromEntries(
  Object.entries(STATUS_TO_API).map(([front, api]) => [api, front]),
)
const SORT_OPTIONS = {
  recent: { ordenarPor: 'criadoEm', ordem: 'desc' },
  dueDate: { ordenarPor: 'prazo', ordem: 'asc' },
  priority: { ordenarPor: 'prioridade', ordem: 'asc' },
}

function mapTask(task) {
  return {
    id: task.id,
    userId: task.usuarioId,
    title: task.titulo,
    status: STATUS_FROM_API[task.status],
    priority: PRIORITY_FROM_API[task.prioridade],
    dueDate: task.prazo,
    createdAt: task.criadoEm,
    updatedAt: task.atualizadoEm,
    completedAt: task.concluidoEm,
  }
}

function toApiTask(data) {
  const result = {}
  if ('title' in data) result.titulo = data.title
  if ('status' in data) result.status = STATUS_TO_API[data.status]
  if ('priority' in data) result.prioridade = PRIORITY_TO_API[data.priority]
  if ('dueDate' in data) result.prazo = data.dueDate || null
  return result
}

async function list({ search = '', status = 'all', priority = 'all', sortBy = 'recent', limit = MAX_LIMIT } = {}) {
  const result = await requestPaginated('/tasks', {
    query: {
      busca: search.trim().length >= 3 ? search.trim() : undefined,
      status: status === 'all' ? undefined : STATUS_TO_API[status],
      prioridade: priority === 'all' ? undefined : PRIORITY_TO_API[priority],
      ...SORT_OPTIONS[sortBy],
      limit,
    },
  })
  return { items: result.items.map(mapTask), total: result.total }
}

async function create(data) {
  return mapTask(await request('/tasks', { method: 'POST', body: toApiTask(data) }))
}

async function update(id, partialData) {
  return mapTask(await request(`/tasks/${id}`, { method: 'PATCH', body: toApiTask(partialData) }))
}

async function remove(id) {
  await request(`/tasks/${id}`, { method: 'DELETE' })
}

async function summary() {
  return request('/tasks/resumo')
}

async function analytics(days = 7) {
  return request('/tasks/analytics', { query: { dias: days } })
}

const taskService = { list, create, update, remove, summary, analytics }

export { taskService }
