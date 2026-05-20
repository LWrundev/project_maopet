//模擬 "清空購物車"

import { useDispatch, useSelector } from "react-redux";
import { useAppSelector } from "./useReduxHooks";
import { setCart, setError, setStatus } from "@/slices/cartSlice";
import { cartRequest } from "@/utils/requstService";

export function useClearCart() {
  const dispatch = useDispatch();
  const cartData = useAppSelector((state) => state.cart.items);

  const onClearCart = async () => {
    if (cartData.length === 0) return;

    try {
      // - 更改資料狀態
      dispatch(setStatus("loading"));

      // Promise.all() 回傳一個 Promise 物件，用map組成陣列，同時發請求。

      await Promise.all(cartData.map((cart) => cartRequest.delOne(cart.id)));
      // 清空redux裡的資料，再更改狀態
      dispatch(setCart([]));
      dispatch(setStatus("succeed"));
    } catch (error) {
      dispatch(setError("操作失敗，請稍後再試"));
    }
  };

  return onClearCart;
}
