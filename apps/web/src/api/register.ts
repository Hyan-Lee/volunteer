import request from '@/utils/request'

export const registerApi = (data: any) => 
    request({
      url: '/user/register',
      method: 'post',
      data,
      validateStatus: (status: number) => 
        status >= 200 && status < 500 
    })
