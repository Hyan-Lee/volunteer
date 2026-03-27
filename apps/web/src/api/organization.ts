import request from "@/utils/request"


export function queryPageApi(params: any) {
  const requestParams = {
    current: params.current || 1,
    size: params.size || 10,
    keyword: params.keyword || '',
    status: params.status || ''
  }
  
  return request({
    url: '/admin/organization/get/organization',
    method: 'get',
    params: requestParams,
    // type: 'organizations' // type property is not standard in axios config, removing it or keeping if it's for interceptor
  })
}

export const addApi = (organization: any) =>  request.post('/admin/organization/add/organization', organization);

export const updateApi = (organization: any) => {
  return request.put('/admin/organization/update/organization', organization);
};

export const deleteApi = (organizationId: string | number) => {
  return request.delete(`/admin/organization/delete/organization`, {
    params: {
      organizationId 
    }
  });
};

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

export const auditApi = (organizationId: string | number, status: any) => {
  return request({
    url: '/admin/organization/audit/organization',
    method: 'post',
    params: {
      organizationId,
      status
    }
  });
};
