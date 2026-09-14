import { createSupabaseServer } from "@/lib/supabase/server";
import type { ProductFull, ProductDetail } from "@/types";

export const productRequest = {
  //-- ✅依條件篩選資料：筆數，無參數則為取全部
  //----    productRequest.getAll(4) = 抓4筆

  getAll: async (limit?: number): Promise<ProductFull[]> => {
    const supabase = await createSupabaseServer();

    let query = supabase
      .from("products")
      .select("*, tags(label), product_skus(price)");

    if (limit) query = query.limit(limit);

    const { data, error } = await query;

    if (error)
      throw new Error(
        `[productRequest.getAll]: ${error.message} (Code: ${error.code})`,
      );
    return data ?? [];
  },

  //-- ✅依條件篩選資料：分類、頁碼，無參數則不請求；回傳 total : 總共抓幾筆資料
  getList: async (options?: {
    keyword?: string;
    category_id?: string;
    sub_category_id?: string;
    event_id?: string;
    sub_event_id?: string;
    page?: number;
    pageSize?: number;
  }): Promise<{ data: ProductFull[]; total: number }> => {
    const supabase = await createSupabaseServer();

    // --❕event_id 要從join表抓來，需特別處理:❕
    // ---  根據有沒有 event_id 決定 select 的內容
    if (options && "event_id" in options) {
      if (options?.event_id) {
        const { data, error, count } = await supabase
          .from("products")
          .select(
            "*,product_event_join!inner(event_id),tags(label),product_skus(price,sold_count)",
            { count: "exact" },
          )
          .eq("product_event_join.event_id", options.event_id);

        if (error)
          throw new Error(
            `[productRequest.getList]: ${error.message} (Code: ${error.code})`,
          );
        return { data: data ?? [], total: count ?? 0 };
      }
    }

    // -- ❕sub_event_id 也要特別處理
    if (options && "sub_event_id" in options) {
      if (options!.sub_event_id) {
        const { data, error, count } = await supabase
          .from("products")
          .select(
            "*,product_sub_event_join!inner(sub_event_id),tags(label),product_skus(price,sold_count)",
            { count: "exact" },
          )
          .eq("product_sub_event_join.sub_event_id", options?.sub_event_id);
        if (error)
          throw new Error(
            `[productRequest.getList]: ${error.message} (Code: ${error.code})`,
          );
        return { data: data ?? [], total: count ?? 0 };
      }
    }

    // -- ❕根據不同參數給 request 加條件
    let query = supabase
      .from("products")
      .select("*, tags(label), product_skus(price,sold_count)", {
        count: "exact",
      });

    // -- 搜尋關鍵字
    if (options?.keyword !== undefined) {
      if (options?.keyword)
        query = query.ilike("title", `%${options.keyword}%`);
    }

    // -- 選擇主分類
    if (options && "category_id" in options) {
      if (options?.category_id) {
        query = query.eq("category_id", options.category_id);
      }
    }
    // -- 選擇次分類
    if (options && "sub_category_id" in options) {
      if (options?.sub_category_id) {
        query = query.eq("sub_category_id", options.sub_category_id);
      }
    }
    // -- 設定頁碼條件 : from, to = 第n 筆~第m 筆
    if (options?.page && options?.pageSize) {
      const from = (options.page - 1) * options.pageSize;
      const to = options.page * options.pageSize - 1;
      query = query.range(from, to);
    }

    const { data, error, count } = await query;
    if (error)
      throw new Error(
        `[productRequest.getList]: ${error.message} (Code: ${error.code})`,
      );

    return { data: data ?? [], total: count ?? 0 }; //加入?? 防呆條件
  },
  // ✅商品列表 : 抓銷量排名前五
  getGrate: async (
    limit: number,
  ): Promise<{ data: ProductFull[]; total: number }> => {
    const supabase = await createSupabaseServer();
    const { data, error, count } = await supabase
      .from("products")
      .select("*,tags(label),product_skus(price,sold_count)", {
        count: "exact",
      })
      .limit(limit);

    if (error)
      throw new Error(
        `[productRequest.getGrate]: ${error.message} (Code: ${error.code})`,
      );

    // 計算每個商品 sold_count的總量，並作排序
    const sort = (data ?? [])
      .map((product) => ({
        ...product,
        totalSold: product.product_skus.reduce(
          (sum: number, sku: { sold_count: number }) =>
            sum + (sku.sold_count ?? 0),
          0,
        ),
      }))
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, limit);

    return { data: sort, total: count ?? 0 };
  },
  // ✅商品列表 : 抓最新前五
  getNew: async (
    limit: number,
  ): Promise<{ data: ProductFull[]; total: number }> => {
    const supabase = await createSupabaseServer();

    const { data, error, count } = await supabase
      .from("products")
      .select("*, tags(label), product_skus(price, sold_count)", {
        count: "exact",
      })
      .order("created_at", { ascending: false }) // 最新的排前面
      .limit(limit);

    if (error)
      throw new Error(
        `[productRequest.getNew]: ${error.message} (Code: ${error.code})`,
      );
    return { data: data ?? [], total: count ?? 0 };
  },
  // ✅抓對應ID的單筆資料
  getOne: async (id: string): Promise<ProductDetail> => {
    const supabase = await createSupabaseServer();

    const { data, error } = await supabase
      .from("products")
      .select(
        "*, tags(label), product_skus(*), categories(title,path), sub_categories(title,path), product_sub_event_join(sub_event_id, sub_event(title, path))",
      )
      .eq("id", id)
      .single(); // ←回傳單筆物件而不是陣列
    if (error)
      throw new Error(
        `[productRequest.getOne]: ${error.message} (Code: ${error.code})`,
      );

    return data;
  },
  // ✅商品詳細頁- 推薦商品 :抓與主體相同分類的資料
  getRecommen: async (
    subCat: number | null,
    limit: number,
  ): Promise<ProductFull[]> => {
    const supabase = await createSupabaseServer();
    const { data, error } = await supabase
      .from("products")
      .select("*, tags(label), product_skus(price)")
      .eq("sub_category_id", subCat)
      .limit(limit);
    if (error)
      throw new Error(
        `[productRequest.getRecommen]: ${error.message} (Code: ${error.code})`,
      );
    return data;
  },
};
