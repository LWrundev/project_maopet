import { OrderItems, OrderList } from "@/types";
import { createSupabaseServer } from "../supabase/server";
import { createSupabaseClient } from "../supabase/client";

export const orderItemRequest = {
  getAll: async (): Promise<OrderList[]> => {
    const supabase = await createSupabaseServer();

    const { data, error } = await supabase
      .from("order_items")
      .select("*,order_items(*)");

    if (error) throw error;

    return data;
  },
  postNew: async (
    postItem: Omit<OrderItems, "id" | "created_at">,
  ): Promise<OrderItems> => {
    const { data, error } = await createSupabaseClient
      .from("order_items")
      .insert(postItem)
      .select()
      .single();

    if (error) throw error;

    return data;
  },
};
