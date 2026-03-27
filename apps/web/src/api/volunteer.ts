import request from "@/utils/request";

export const getVolunteerStats = (params: any) => {
  return request({
    url: '/statistics/volunteer',
    method: 'post',
    data: params
  })
}
