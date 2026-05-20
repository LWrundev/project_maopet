import { cartRequest } from "@/utils/requstService";
import { useDispatch } from "react-redux";
import { setCart } from "@/slices/cartSlice";

// 處理加入新商品到購物車 的邏輯
// - 如果商品已經存在於購物車，那就增加該數量

export const useAddToCart = () => {
  const dispatch = useDispatch();

  const addToCart = async (selectedSku: Sku, qty: number) => {
    try {
      // - 1️⃣抓取目前的購物車資料
      const currentCarts = await cartRequest.getAll<cart[]>();

      // -- 2️⃣比對skuId 是否重複 (沒重複的話，existItem = undefined)
      const existItem = currentCarts.find(
        (cart: cart) => cart.skuId === selectedSku.id,
      );
      if (existItem) {
        //  -- 如果 skuId 重複了，那就將數量相加
        let updateQty = existItem.quantity + qty;
        //  -- 超出庫存量的話，數量強制等於庫存量
        if (updateQty > selectedSku.stock) {
          updateQty = selectedSku.stock;
        }
        // 發送put請求
        await cartRequest.patchOne(existItem.id, { quantity: updateQty });
      } else {
        // 沒有重複，就POST 新資料
        const newItem = {
          skuId: selectedSku.id,
          petProductsId: selectedSku.petProductId,
          quantity: qty,
          createAt: new Date().toISOString(),
        };
        await cartRequest.postNew(newItem);
      }
      //- 3️⃣購物車更新，重新GET 並餵給redux
      const newCarts = await cartRequest.getAll<cart[]>({
        _expand: "petProducts",
      });
      dispatch(setCart(newCarts));
    } catch (error) {}
  };
  return addToCart;
};
