export async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Token ${token}`

  const response = await fetch(`/api${path}`, { ...options, headers })
  const data = await response.json().catch(() => null)

  if (!response.ok) {
    // token no longer valid, log the user out
    if (response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      window.location.href = '/login'
    }
    throw new Error(errorMessage(data))
  }
  return data
}

// django returns errors in different shapes, take the first message
function errorMessage(data) {
  if (!data) return 'Something went wrong. Try again.'
  let value = data
  let field = ''
  while (typeof value === 'object') {
    const key = Object.keys(value).find((k) => value[k] && Object.keys(value[k]).length)
    if (key === undefined) break
    if (isNaN(key) && key !== 'detail') field = key
    value = value[key]
  }
  return field ? `${field}: ${value}` : String(value)
}

export function money(amount) {
  return `KSh ${Number(amount).toLocaleString()}`
}
