import { getToken } from '../context/authStorage'

const API_URL = import.meta.env.VITE_API_URL

let onInvalidSession = () => {}

function registerInvalidSessionHandler(handler) {
  onInvalidSession = handler
}

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

function buildUrl(path, query) {
  const url = new URL(path, API_URL)
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  }
  return url
}

async function send(path, { method = 'GET', body, query } = {}) {
  if (!API_URL) {
    throw new Error('VITE_API_URL não foi definida. Copie .env.example para .env e reinicie o npm run dev.')
  }

  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Não foi possível falar com o servidor. Verifique se a API está no ar.')
  }

  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) {
    if (response.status === 401 && token) onInvalidSession()
    const detail = typeof data?.detail === 'string' ? data.detail : null
    throw new HttpError(response.status, detail ?? `Erro ${response.status} ao falar com o servidor.`)
  }
  return { data, response }
}

async function request(path, options) {
  const { data } = await send(path, options)
  return data
}

async function requestPaginated(path, options) {
  const { data, response } = await send(path, options)
  const total = Number(response.headers.get('X-Total-Count') ?? data.length)
  return { items: data, total }
}

export { request, requestPaginated, registerInvalidSessionHandler, HttpError }
