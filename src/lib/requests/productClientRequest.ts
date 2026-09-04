import { createSupabaseClient } from "@/lib/supabase/client";
import type { ProductFull, ProductDetail, Product } from "@/types";

export const productClientRequest = {
  // ✅願望清單- 用ID陣列抓資料
  getByIds: async (ids: string[]): Promise<Product[]> => {
    if (ids.length === 0) return [];

    const { data, error } = await createSupabaseClient
      .from("products")
      .select("*")
      .in("id", ids);

    if (error) throw error;

    return data ?? [];
  },
};
