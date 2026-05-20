import { useState, useEffect, useCallback } from "react";

type apiReFun<T> = (param: any) => Promise<{ data: T } | any>;

export default function useFetch<T>(
  requestFunc: apiReFun<T>,
  param: object | string = {},
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const res = await requestFunc(param);
      setData(res.data ? res.data : res);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [requestFunc, JSON.stringify(param)]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, isError, refetch: fetchData };
}
