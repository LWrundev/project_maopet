// - hook: 商品加入 "我的最愛" 邏輯

import { favRequest } from "@/lib/local/favRequest";
import { useAppDispatch, useAppSelector } from "./useReduxHooks";
import { addFav, removeFav } from "@/slices/favSlice";

export const useFav = (productId: string) => {
  const dispatch = useAppDispatch();
  const favItems = useAppSelector((state) => state.fav.items);
  // - 判斷商品是否在我的最愛， 回傳布林
  const isFav = favItems.includes(productId);

  // - 新增或移除我的最愛
  const toggleFav = () => {
    if (isFav) {
      favRequest.remove(productId);
      dispatch(removeFav(productId));
    } else {
      favRequest.add(productId);
      dispatch(addFav(productId));
    }
  };

  return { isFav, toggleFav };
};
