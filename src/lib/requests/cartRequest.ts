// - 客戶端請求

import { Cart, CartFull } from "@/types";
import { createSupabaseClient } from "../supabase/client";

export const cartRequest = {
  getAll: async (): Promise<CartFull[]> => {
    const { data, error } = await createSupabaseClient
      .from("carts")
      .select("*,product_skus(*,products(id,title,main_image))");

    if (error) throw error;

    return data ?? [];
  },
  // - 新增購物車
  postNew: async (skuId: string, quantity: number): Promise<Cart> => {
    const { data, error } = await createSupabaseClient
      .from("carts")
      .insert({
        sku_id: skuId,
        quantity,
      })
      .select()
      .single();

    if (error) throw error;

    return data;
  },
  // - 修改購物車
  patchOne: async (id: string, quantity: number): Promise<Cart> => {
    const { data, error } = await createSupabaseClient
      .from("carts")
      .update({ quantity })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    return data;
  },
  // - 刪除購物車(單)
  delOne: async (id: string): Promise<void> => {
    const { error } = await createSupabaseClient
      .from("carts")
      .delete()
      .eq("id", id);

    if (error) throw error;
  },

  // - 清空購物車
  delAll: async (): Promise<void> => {
    const { error } = await createSupabaseClient
      .from("carts")
      .delete()
      .not("id", "is", null);
    console.log(error);
    if (error) throw error;
  },
};
