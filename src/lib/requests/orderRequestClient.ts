import { createSupabaseClient } from "../supabase/client";
import { CartRedux, Order, OrderList } from "@/types";
export const orderRequestClient = {
  // - 新增新order + order_items資料
  postNew: async (
    orderInfo: Omit<Order, "id" | "created_at">,
    items: CartRedux[],
  ): Promise<OrderList[]> => {

    // -⭐- 扣庫存，超出庫存的話就取消訂單
    for(const item of items){
      const {data: updatedSku, error:stockError} = await createSupabaseClient
        .rpc('deduct_stock',{
          sku_id: item.sku_id,
          qty: item.quantity
        })
         //    ---     由資料庫計算庫存扣除
      
      if(stockError || !updatedSku) {
        throw new Error(`商品「${item.title}」庫存不足`)
      }
    }
    
    // -⭐- 建立order
    const { data: orderData, error: orderError } = await createSupabaseClient
      .from("orders")
      .insert(orderInfo)
      .select()
      .single();

    if (orderError) throw orderError;

    // -⭐- 建立 order items
    const itemlist = items.map((i) => ({
      order_id: orderData.id,
      sku_id: i.sku_id,
      quantity: i.quantity,
      snapshot_price: i.price,
      snapshot_title: i.price,
      snapshot_product_title: i.title,
      snapshot_image: i.image,
      snapshot_weight: i.weight ?? 0,
    }));

    const { error: itemsError } = await createSupabaseClient
      .from("order_items")
      .insert(itemlist);

    if (itemsError) throw itemsError;
    return orderData;
  },
};
