import request from "@/utils/request";

export const getOrganizations = () => {
  return request({
    url: '/statistics/organizations/hot-ranking',
    method: 'get',
  })
}

export const getActivities = () => {
  return request({
    url: '/statistics/activities/hot-ranking',
    method: 'get',
  })
}

export const getActivityCategories = (params?: any) => {
    return request({
      url: '/statistics/activities/categories/statistics',
      method: 'get',
      params: params  
    })
  }

export const getActivityStatistics = (params?: any) => {
  return request({
    url: '/statistics/activities/trend',
    method: 'get',
    params: params  
  })
}
