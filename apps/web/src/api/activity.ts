import request from '@/utils/request'

export const queryAllActivitysApi = () => {
    return request({
      url: '/admin/activity/category',
      method: 'get'
    })
  }

export const queryInfoApi = (categoryId: string | number) => request.get(`/admin/activity/category/${categoryId}`);

export const addApi = (data: any) => request({
  url: '/admin/activity/category',
  method: 'post',
  data: data 
})

export const updateApi = (data: any) => request({
  url: `/admin/activity/category`,
  method: 'put',
  data: data 
})

export const deleteApi = (categoryId: string | number) => {
    return request({
      url: `/admin/activity/category/${categoryId}`,
      method: 'delete'
    })
  }
