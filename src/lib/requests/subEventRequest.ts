import { SubEvent } from "@/types";
import { createSupabaseServer } from "../supabase/server";

export const subEventRequest = {
  getAll: async (): Promise<SubEvent[]> => {
    const supabase = await createSupabaseServer();
    const { data, error } = await supabase.from("sub_event").select("*");
    console.log("sub_event error:", error);
    if (error) throw error;
    return data;
  },
};
