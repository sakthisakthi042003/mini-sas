const USER_KEY = 'user'
const TOKEN_KEY = 'token'

export function getStoredAuth() {
  const token = localStorage.getItem(TOKEN_KEY) || null
  const userRaw = localStorage.getItem(USER_KEY)
  const user = userRaw ? safeJsonParse(userRaw) : null
  return { token, user }
}

export function setStoredAuth({ token, user }) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)

  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user))
  else localStorage.removeItem(USER_KEY)
}

export function clearStoredAuth() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

function safeJsonParse(value) {
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

