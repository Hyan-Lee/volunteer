import request from '@/utils/request'

  export const queryAllRewardsApi = (reward: any) => request.post('/admin/point-products/list', reward);
  

export const addApi = (reward: any) => request.post('/admin/point-products', reward);

export const queryInfoApi = (rewardItemId: string | number) => request.get(`/admin/point-products/${rewardItemId}`);


export const updateApi = (reward: any) => request.put(`/admin/point-products/${reward.rewardItemId}`, reward);

export const deleteApi = (id: string | number) => {
    return request({
      url: `/admin/point-products/${id}`,
      method: 'delete'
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
