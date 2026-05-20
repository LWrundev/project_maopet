// 存取購物車的資料，並餵給redux

"use client";

import useFetch from "@/customHook/useFetch";
import { setCart, setError, setStatus } from "@/slices/cartSlice";
import { cartRequest } from "@/utils/requstService";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function CartSync() {
  const {
    data: cartData,
    isLoading,
    isError,
    refetch,
  } = useFetch<cart[]>(cartRequest.getAll, { _expand: "petProducts" });

  const dispatch = useDispatch();

  useEffect(() => {
    if (isLoading) {
      dispatch(setStatus("loading"));
    } else if (isError) {
      dispatch(setError("購物車資料被吃掉了🐱請稍後再試"));
    } else if (cartData) {
      dispatch(setCart(cartData));
    }
  }, [cartData, isLoading, isError, dispatch]);
  return null;
}
