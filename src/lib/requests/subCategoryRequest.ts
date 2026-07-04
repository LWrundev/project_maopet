import { SubCategory } from "@/types";
import { createSupabaseServer } from "../supabase/server";

export const subCategoryRequest = {
  getAll: async (): Promise<SubCategory[]> => {
    const supabase = await createSupabaseServer();
    const { data, error } = await supabase.from("sub_categories").select("*");
    console.log("sub_event error:", error);
    if (error) throw error;

    return data;
  },
};
