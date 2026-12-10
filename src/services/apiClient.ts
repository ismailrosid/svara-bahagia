const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false' && !API_BASE_URL

export const apiConfig = {
  baseUrl: API_BASE_URL,
  useMock: USE_MOCK_API,
}

export function getAdminBearerToken(): string | null {
  try {
    const raw = localStorage.getItem('svara_bahagia_admin_session_v1')
    if (!raw) return null
    const parsed = JSON.parse(raw) as { token?: string }
    return parsed?.token || null
  } catch {
    return null
  }
}

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  const token = getAdminBearerToken()

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(!isFormData ? { 'Content-Type': 'application/json' } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> | undefined),
  }

  const response = await fetch(url, {
    ...options,
    headers,
  })

  if (!response.ok) {
    let message = `API Error ${response.status}: ${response.statusText}`
    try {
      const errorBody = (await response.json()) as { message?: string; errors?: Record<string, string[]> }
      if (errorBody?.message) {
        message = errorBody.message
      }
    } catch {
      // keep default status message
    }
    throw new Error(message)
  }

  return response.json() as Promise<T>
}

export async function fetchProtectedBlobUrl(endpoint: string): Promise<string> {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`
  const token = getAdminBearerToken()
  const response = await fetch(url, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  if (!response.ok) {
    throw new Error(`Gagal memuat file (${response.status})`)
  }
  const blob = await response.blob()
  return URL.createObjectURL(blob)
}

export function simulateNetworkDelay(ms = 240): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
