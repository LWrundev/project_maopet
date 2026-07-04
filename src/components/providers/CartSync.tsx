// 存取購物車的資料，並餵給redux

"use client";

import { setCart, setError, setStatus } from "@/slices/cartSlice";
import { cartRequest } from "@/lib/requests/cartRequest";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function CartSync() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCart = async () => {
      try {
        dispatch(setStatus("loading"));
        const cartData = await cartRequest.getAll();
        dispatch(setCart(cartData));
      } catch (error) {
        dispatch(setError("購物車資料被吃掉了🐱請稍後再試"));
      }
    };
    fetchCart();
  }, [dispatch]);

  return null;
}
