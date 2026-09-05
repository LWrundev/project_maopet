// 幫每張常用的資料表建立簡短的型別別名
// 從 supabase自動跑出來，每個資源的型別設定
// Row: { ... }      從資料庫「讀出來」的資料長什麼樣
// Insert: { ... }   「新增」時要傳入什麼
// Update: { ... }   「修改」時要傳入什麼
import { createClient } from "@supabase/supabase-js";
import type { QueryData } from "@supabase/supabase-js";
import type { Database } from "./database";

export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type SubCategory = Database["public"]["Tables"]["sub_categories"]["Row"];
export type Event = Database["public"]["Tables"]["events"]["Row"];
export type SubEvent = Database["public"]["Tables"]["sub_event"]["Row"];
export type Cart = Database["public"]["Tables"]["carts"]["Row"];
export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type OrderItems = Database["public"]["Tables"]["order_items"]["Row"];

//--- 商品型別系列 ---

export type Product = Database["public"]["Tables"]["products"]["Row"];
export type ProductSku = Database["public"]["Tables"]["product_skus"]["Row"];
export type ProductWithTag = Product & {
  tags: { label: string } | null;
};
// - 商品卡片的資料架構
export type ProductFull = ProductWithTag & {
  product_skus: ProductSku[];
};

// -- 推導 getOne 的回傳型別
const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);

const productDetailQuery = supabase
  .from("products")
  .select(
    "*, tags(label), product_skus(*), categories(title,path), sub_categories(title,path), product_sub_event_join(sub_event_id, sub_event(title, path))",
  )
  .single();

export type ProductDetail = QueryData<typeof productDetailQuery>;

//- product.spec 在supabase設定為jsonb，無法被轉換為精確的型別，需要另外使用型別斷言設定
export type ProductSpec = {
  origin: string;
  applicable: string;
  packagingSize: string;
  validityPeriod: string;
};

// - 用於扁平化的分類列表
export type CategoryItem = {
  id: number | string;
  title: string | null;
  path: string | null;
  icon?: string | null;
};

// - 購物車 -

const cartFullQuery = supabase
  .from("carts")
  .select("*,product_skus(*,products(id,title,main_image))");

export type CartFull = QueryData<typeof cartFullQuery>[number];

// -- 用於REDUX state型別

export type CartRedux = {
  id: string;
  sku_id: string;
  product_title: string;
  title: string;
  price: number;
  weight?: string;
  image: string;
  quantity: number;
  products_id?: string;
};

// - 訂單 -

const orderListQuery = supabase.from("orders").select("*,order_items(*)");

export type OrderList = QueryData<typeof orderListQuery>[number];

// - 我的最愛 -

export type FavType = {
  items: string[];
};
