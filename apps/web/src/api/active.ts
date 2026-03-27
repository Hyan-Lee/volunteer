import request from "@/utils/request"

export const createActivityApi  = (active: any) => request.post('/admin/activities', active)

export const getActivityDetailApi  = (id: string | number) => request.get(`/admin/activity/${id}`)

export const deleteActivityApi  = (activityId: string | number) => request.delete(`/admin/activity/${activityId}/delete`)

export const getAllActivitiesApi  = (params: any) => request.get('/admin/activities', { params })

export const queryPendingActivitiesApi = (params: any) => {
    return request({
      url: '/admin/activities/pending',
      method: 'post', 
      data: params 
    })
  }

  export const getAllActivityAuditLogsApi = () => {
    return request({
      url: '/admin/activity/audit-log',
      method: 'get',
    })
  }

export const auditActivityApi = (activityId: string | number, data: any, params: any) => {
  return request({
    url: `/admin/${activityId}/audit`,
    method: 'post',
    data, 
    params, 
    headers: {
      'Content-Type': 'application/json'
    }
  })
}

export const feedbackActivityApi = (activityId: string | number, data: any) => {
  return request({
    url: `/admin/${activityId}/feedback`,
    method: 'post',
    data, 
    headers: {
      'Content-Type': 'application/json'
    }
  })
}

export const uploadApi = (formData: FormData) => {
  return request({
    url: '/file/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
