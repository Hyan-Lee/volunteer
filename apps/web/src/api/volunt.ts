import request from "@/utils/request";

export function queryPageApi(params: any) {
  return request({
    url: '/volunteer/list',
    method: 'get',
    params
  })
}

export const queryInfoApi = (userId: string | number) =>  request.get(`/volunteer/detail/${userId}`);

export const updateApi = (volunt: any) =>  request.post('/volunteer/updateInfo', volunt);


export const addVolunteerApi = (volunt: any) =>  request.post('/volunteer/addInfo', volunt);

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

export const auditVolunteerApi = (data: any) => {
  return request({
    url: '/volunteer/reviewAuth',
    method: 'post',
    data: data
  })
}
