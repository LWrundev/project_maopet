import { CartFull, CartRedux, Order, OrderList } from "@/types";

import { createSupabaseServer } from "../supabase/server";

// - 訂單請求 -

export const orderRequest = {
  // - 請求列表
  getAll: async (): Promise<OrderList[]> => {
    const supabase = await createSupabaseServer();

    const { data, error } = await supabase.from("orders").select("*");

    if (error) throw error;

    return data;
  },
  // - 請求單一詳情
  getOne: async (id: string): Promise<OrderList> => {
    const supabase = await createSupabaseServer();

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;

    return data;
  },
};
