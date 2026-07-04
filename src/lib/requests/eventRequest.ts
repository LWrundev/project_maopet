import { Event } from "@/types";
import { createSupabaseServer } from "../supabase/server";

export const eventRequest = {
  getAll: async (): Promise<Event[]> => {
    const supabase = await createSupabaseServer();
    const { data, error } = await supabase.from("events").select("*");
    if (error) throw error;
    console.log("sub_event error:", error);
    return data;
  },
};
