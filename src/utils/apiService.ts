import axios from "axios";
//API攔截器
interface TypeApiRes<T> {
  data: T;
  meta?: {
    total?: number;
    lastModified?: string;
  };
}

const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 3000,
  headers: {},
});

apiInstance.interceptors.response.use(
  (response) => {
    if (response.headers["x-total-count"]) {
      return {
        data: response.data,
        meta: {
          total: Number(response.headers["x-total-count"]),
        },
      };
    }
    return response.data;
  },
  (error) => {
    console.error(error.response?.data);
    return Promise.reject(error);
  },
);

export default apiInstance;
