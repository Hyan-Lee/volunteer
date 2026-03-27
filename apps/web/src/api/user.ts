import request from "@/utils/request"

export const queryPageApi = (params: any) => {
  return request({
    url: '/user/list',
    method: 'get',
    params: {
      page: params.page,   
      size: params.size,      
      keyword: params.keyword,
      },

  })
}

export const queryInfoApi = (id: number | string) => {
  return request({
    url: `/user/${id}`,
    method: 'get'
  })
}

export const queryName = (params: any) => {
  return request({
    url: "/user/getByUsername",
    method: 'get',
    params
  })
}


export const updateApi = (data: any) => {
  return request({
    url: '/user/update',
    method: 'put',
    data: {
      ...data,
      userId: data.userId || data.id, 
    }
  })
}


export const deleteApi = (id: number | string) => {
  return request({
    url: `/user/${id}`,
    method: 'delete'
  })
}
