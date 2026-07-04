import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store";

import { CartFull, CartRedux } from "@/types";

interface CartState {
  items: CartRedux[];
  status: "idle" | "loading" | "succeed" | "fail"; // - 購物車請求狀態
  error: string | null;
}
const initialState: CartState = {
  items: [],
  status: "idle",
  error: null,
};
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    //- 處理資料傳輸結果的回饋方式
    setStatus: (state, action: PayloadAction<CartState["status"]>) => {
      state.status = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.status = "fail";
      state.error = action.payload;
    },

    // 把GET 到的購物車原始資料整理成想要的內容
    setCart: (state, action: PayloadAction<CartFull[]>) => {
      state.items = action.payload.map((cart) => {
        return {
          id: cart.id,
          sku_id: cart.sku_id || "錯誤的商品ID",
          product_title: cart.product_skus?.products?.title || "找不到商品",
          price: cart.product_skus?.price || 99999,
          title: cart.product_skus?.title || "無商品資訊",
          image: cart.product_skus?.products?.main_image ?? "",
          quantity: cart.quantity ?? 0,
          products_id: cart.product_skus?.products?.id ?? "",
        };
      });
      state.status = "succeed";
      state.error = null;
    },
    // 更新既有商品數量
    updateQty: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>,
    ) => {
      const { id, quantity } = action.payload;
      const targetCart = state.items.find((item) => item.id === id);
      if (targetCart) {
        targetCart.quantity = quantity;
      }
    },
    // 移除購物車單項
    removeCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },

    // 清空購物車
    clearCart: (state) => {
      state.items = [];
      state.status = "idle";
    },
  },
});

export const {
  setCart,
  updateQty,
  removeCart,
  clearCart,
  setStatus,
  setError,
} = cartSlice.actions;
//- 計算購物車總金額
export const cartTotalPrice = (state: RootState) => {
  return state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
};

export default cartSlice.reducer;
