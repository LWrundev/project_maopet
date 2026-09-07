import { Category } from "@/types";
import { createSupabaseServer } from "../supabase/server";

export const categoryRequest = {
  getAll: async (): Promise<Category[]> => {
    const supabase = await createSupabaseServer();
    const { data, error } = await supabase.from("categories").select("*");
    if (error) throw error;
    return data;
  },
};
