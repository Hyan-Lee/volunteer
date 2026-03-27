import request from '@/utils/request'

export const getFeedbackListApi = (params: any) => {
  return request({
    url: '/api/feedback',
    method: 'get',
    params
  })
}

export const getFeedbackPageApi = (params: any) => {
  return request({
    url: '/api/feedback/keyword',
    method: 'get',
    params
  })
}

export  const getFeedbackDetailApi = (params: any) => {
  return request({
    url: '/api/feedback/rating',
    method: 'get',
    params
  })
}
