import { HttpError, request } from './httpClient'

function mapUser(user) {
  return {
    id: user.id,
    name: user.nome,
    email: user.email,
    createdAt: user.criadoEm,
  }
}

async function verifyCredentials(email, password) {
  try {
    const session = await request('/usuarios/login', {
      method: 'POST',
      body: { email, senha: password },
    })
    return { accessToken: session.accessToken, user: mapUser(session.usuario) }
  } catch (error) {
    if (error instanceof HttpError && error.status === 401) return null
    throw error
  }
}

async function create({ nome, email, senha }) {
  const user = await request('/usuarios', { method: 'POST', body: { nome, email, senha } })
  return mapUser(user)
}

async function findCurrentUser() {
  return mapUser(await request('/usuarios/me'))
}

async function requestPasswordReset(email) {
  return request('/usuarios/esqueci-senha', {
    method: 'POST',
    body: { email },
  })
}

async function resetPassword(token, newPassword) {
  return request('/usuarios/redefinir-senha', {
    method: 'POST',
    body: { token, novaSenha: newPassword },
  })
}

const userService = {
  verifyCredentials,
  create,
  findCurrentUser,
  requestPasswordReset,
  resetPassword,
}

export { userService }
