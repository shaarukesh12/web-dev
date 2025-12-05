const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function getToken() {
  return localStorage.getItem('authToken')
}

export async function apiGet(endpoint) {
  const token = getToken()
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })
    
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || `API error: ${res.status}`)
    }
    
    return await res.json()
  } catch (err) {
    console.error('API GET error:', err)
    throw err
  }
}

export async function apiPost(endpoint, body) {
  const token = getToken()
  try {
    const isFormData = body instanceof FormData
    const headers = {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(! isFormData && { 'Content-Type': 'application/json' }),
    }

    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers,
      body: isFormData ? body : JSON.stringify(body),
    })

    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || `API error: ${res.status}`)
    }

    return await res.json()
  } catch (err) {
    console.error('API POST error:', err)
    throw err
  }
}

export async function apiPut(endpoint, body) {
  const token = getToken()
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || `API error: ${res.status}`)
    }

    return await res.json()
  } catch (err) {
    console.error('API PUT error:', err)
    throw err
  }
}

export async function apiDelete(endpoint) {
  const token = getToken()
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    })

    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || `API error: ${res.status}`)
    }

    return await res.json()
  } catch (err) {
    console.error('API DELETE error:', err)
    throw err
  }
}
