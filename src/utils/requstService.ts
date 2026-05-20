import apiInstance from "./apiService";

//-- 通用的參數型別
type RequestParam = Record<string, unknown>;

// 由於axios 強制回傳type: Promise<AxiosResponse<T>>，但 apiInstance 改變的結構，造成錯誤，故使用斷言 as unknown as Promise<T> 強制更改型別

//-- 商品請求
export const productRequest = {
  //- 全部
  getAll: <T>(param?: RequestParam): Promise<T> => {
    return apiInstance.get("petProducts", {
      params: param,
    }) as unknown as Promise<T>;
  },
  //- 單一
  getOne: <T>({ id }: { id: string }): Promise<T> => {
    return apiInstance.get(`petProducts/${id}`);
  },
};
//-- 商品分類請求
export const categoryRequest = {
  getAll: <T>(param?: RequestParam): Promise<T> => {
    return apiInstance.get("petNavigations", {
      params: param,
    }) as unknown as Promise<T>;
  },
};
//-- 購物車請求
export const cartRequest = {
  //- 全部
  getAll: <T>(param?: RequestParam): Promise<T> => {
    return apiInstance.get("petCarts", {
      params: param,
    }) as unknown as Promise<T>;
  },
  //- 單一
  getOne: <T>({ id }: { id: string }): Promise<T> => {
    return apiInstance.get(`petCarts/${id}`) as unknown as Promise<T>;
  },
  //- 新增
  postNew: <T>(data: RequestParam): Promise<T> => {
    return apiInstance.post("petCarts", data) as unknown as Promise<T>;
  },
  //-修改
  putOne: <T>({ id }: { id: string }, data: RequestParam): Promise<T> => {
    return apiInstance.put(`petCarts/${id}`, data) as unknown as Promise<T>;
  },
  patchOne: <T>(id: string, data: RequestParam): Promise<T> => {
    return apiInstance.patch(`petCarts/${id}`, data) as unknown as Promise<T>;
  },
  //- 刪除
  delOne: <T>(id: string): Promise<T> => {
    return apiInstance.delete(`petCarts/${id}`) as unknown as Promise<T>;
  },
};
//-- 訂單請求
export const orderRequest = {
  getAll: <T>(param?: RequestParam): Promise<T> => {
    return apiInstance.get("petOrders", {
      params: param,
    }) as unknown as Promise<T>;
  },
  getOne: <T>(id: string): Promise<T> => {
    return apiInstance.get(`petOrders/${id}`) as unknown as Promise<T>;
  },
  postNew: <T>(data: RequestParam): Promise<T> => {
    return apiInstance.post("petOrders", data) as unknown as Promise<T>;
  },
  patchOne: <T>(id: string, data: RequestParam): Promise<T> => {
    return apiInstance.patch(`petOrders/${id}`, data) as unknown as Promise<T>;
  },
};
