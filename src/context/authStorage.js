const TOKEN_KEY = 'todolist:token'

function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

function persistToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

export { getToken, persistToken }
