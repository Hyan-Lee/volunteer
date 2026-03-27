import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { store } from '@/store'
import { logout } from '@/store/userSlice'

// Define the response structure
export interface ApiResponse<T = any> {
  code: number | string
  data: T
  msg: string
  [key: string]: any
}

const request = axios.create({
  baseURL: 'http://192.168.43.170:8081',
  // baseURL: 'http://192.168.162.57:8081',
  timeout: 600000
})

request.interceptors.request.use(
  (config) => {
    // Get token from Redux store
    const state = store.getState()
    const token = state.user.token
    
    // Fallback to localStorage if store is empty (e.g. before hydration completes or direct usage)
    // But since we hydrate initial state from localStorage in userSlice, store.getState() should be sufficient.
    
    if (token) {
      config.headers.token = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

request.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response && error.response.status === 200) {
      alert('登录失效, 请重新登录')
      // Dispatch logout action to clear state
      store.dispatch(logout())
      window.location.href = '/login'
    } else {
      console.error('API Error:', error)
      // alert('接口访问异常')
    }
    return Promise.reject(error)
  }
)

// Define a custom interface that overrides the return types of axios methods
// We don't extend AxiosInstance to avoid return type conflicts, but we include common Axios methods
interface CustomAxiosInstance {
  (config: AxiosRequestConfig): Promise<ApiResponse>
  (url: string, config?: AxiosRequestConfig): Promise<ApiResponse>
  defaults: AxiosInstance['defaults']
  interceptors: AxiosInstance['interceptors']
  getUri: AxiosInstance['getUri']
  request: <T = any, R = ApiResponse<T>, D = any>(config: AxiosRequestConfig<D>) => Promise<R>
  get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  head<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  options<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
  patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>>
}

export default request as unknown as CustomAxiosInstance
