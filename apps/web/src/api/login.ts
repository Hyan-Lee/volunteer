import request from '@/utils/request'

export const loginApi = (data: any) => {
    const params = new URLSearchParams()
    params.append('username', data.username)
    params.append('password', data.password)
    
    return request.post(`/user/login?${params.toString()}`, {})
}
