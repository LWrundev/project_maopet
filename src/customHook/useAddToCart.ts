import { useDispatch } from "react-redux";
import { setCart } from "@/slices/cartSlice";
import { ProductSku } from "@/types";
import { cartRequest } from "@/lib/requests/cartRequest";

// 處理 [ 加入新商品到購物車 ] 的邏輯
// - 如果商品已經存在於購物車，那就增加該數量

export const useAddToCart = () => {
  const dispatch = useDispatch();

  const addToCart = async (selectedSku: ProductSku, qty: number) => {
    try {
      // - 1️⃣抓取目前的購物車資料
      const currentCarts = await cartRequest.getAll();

      // - 2️⃣比對skuId 是否重複 (沒重複的話，existItem = undefined)
      const existItem = currentCarts.find(
        (cart) => cart.sku_id === selectedSku.id,
      );

      if (existItem) {
        //  -- 如果 skuId 重複了，那就將數量相加
        let updateQty = (existItem.quantity ?? 1) + qty;
        //  -- 超出庫存量的話，數量強制等於庫存量
        if (updateQty > selectedSku.stock) {
          updateQty = selectedSku.stock;
        }
        // 發送請求 修改既有資料
        await cartRequest.patchOne(existItem.id, updateQty);
      } else {
        // 沒有重複，就POST 新資料
        await cartRequest.postNew(selectedSku.id, qty);
      }

      // - 3️⃣購物車更新，重新GET 並餵給redux
      const newCarts = await cartRequest.getAll();
      dispatch(setCart(newCarts));
    } catch (error) {}
  };
  return addToCart;
};
