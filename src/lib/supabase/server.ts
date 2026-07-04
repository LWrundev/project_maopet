// 🦕 建立伺服器請求實體
// 主要應用：商品列表 / 詳情、訂單列表 / 詳情
// -- 雖然這個專案沒有AUTH，但伺服端預設要抓cookies，所以還是要附上
import { createServerClient } from "@supabase/ssr";
//  - 用來抓cookies 的方法
import { cookies } from "next/headers";

export const createSupabaseServer = async () => {
  const cookieStore = await cookies();

  return createServerClient(
    // 加上❕跟TS說，這筆資料一定不會是 undefined
    process.env.NEXT_PUBLIC_SUPABASE_URL!, //專案網址
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, //金鑰
    {
      cookies: {
        getAll() {
          return cookieStore.getAll(); // 告訴supabase，cookies要用這個方法抓
        },
      },
    },
  );
};
