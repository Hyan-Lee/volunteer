import request from "@/utils/request";

export const addApi = (data: any) => {
  return request({
    url: "/roles",
    method: "post",
    data,
  });
};

export const updateApi = (data: any) => {
  return request({
    url: "/roles",
    method: "put",
    data,
  });
};

export const deleteApi = (id: string | number) => {
  return request({
    url: `/roles/${id}`,
    method: "delete",
  });
};

export const queryInfoApi = (id: string | number) => request.get(`/role/detail/${id}`);

export const queryAllApi = () => {
  return request({
    url: "/roles",
    method: "get",
  });
};
