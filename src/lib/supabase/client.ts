// 🐟 建立客戶端請求實體
// 主要應用：購物車列表

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

// 建立並匯出全域唯一的 Supabase 連線窗口（客戶端）
export const createSupabaseClient = createClient(supabaseUrl, supabaseKey);
