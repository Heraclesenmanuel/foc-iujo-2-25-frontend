import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'

const API_BASE = (import.meta.env?.VITE_API_URL as string) ?? 'http://localhost:3785/api/v1'

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000,
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Error de red. Verifica que la API esté disponible.'
    return Promise.reject(new Error(message))
  },
)

export const httpGet = async <T>(
  path: string,
  config: AxiosRequestConfig = {},
): Promise<T> => {
  console.log(`httpGet iniciando para: ${path}`, {
    baseURL: apiClient.defaults.baseURL,
    fullUrl: `${apiClient.defaults.baseURL}${path}`,
    config
  })
  
  try {
    const response = await apiClient.get<T>(path, config)
    console.log(`httpGet exitoso para: ${path}`, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      dataKeys: Object.keys(response.data || {})
    })
    return response.data
  } catch (error) {
    console.error(`httpGet error para: ${path}: ${error}`);
    throw error // Re-lanzar para que lo capture listAreas
  }
}

export type ApiListResponse<T> = {
  message?: string
  data?: T
}
