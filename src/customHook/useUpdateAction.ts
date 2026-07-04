import { removeCart, setError, updateQty } from "@/slices/cartSlice";
import { cartRequest } from "@/lib/requests/cartRequest";
import { useCallback, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
// 購物車 : 刪除 & 更改數量
export const useUpdateAction = (refetch?: () => Promise<void>) => {
  const dispatch = useDispatch();
  //--刪除單一項目
  const onDeleteCart = useCallback(
    async (id: string) => {
      try {
        await cartRequest.delOne(id);
        dispatch(removeCart(id));
      } catch (error) {
        dispatch(setError("商品刪除失敗，請稍後再試"));
      }
    },
    [dispatch],
  );
  //--修改商品數量
  const onQtyUpdate = useCallback(
    async (id: string, newQty: number) => {
      try {
        await cartRequest.patchOne(id, newQty);
        dispatch(updateQty({ id, quantity: newQty }));
      } catch (error) {
        dispatch(setError("商品數量修改失敗，請稍後再試"));
      }
    },
    [dispatch],
  );
  //--修改商品數量 -debouce 延遲更新
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // --- 清理 timeout
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const onQtyUpdateDebounce = useCallback(
    (id: string, newQty: number, oldQty: number) => {
      //- 操作時立即更新redux(樂觀更新)
      dispatch(updateQty({ id, quantity: newQty }));
      if (timerRef.current) clearTimeout(timerRef.current);

      timerRef.current = setTimeout(async () => {
        //- 延遲0.5秒進行API請求
        try {
          await cartRequest.patchOne(id, newQty);
        } catch (error) {
          //- 請求失敗時，將數量改回原本的
          dispatch(updateQty({ id, quantity: oldQty }));
          dispatch(setError("商品數量修改失敗，請稍後再試"));
        }
      }, 500);
    },
    [dispatch],
  );

  return { onDeleteCart, onQtyUpdateDebounce, onQtyUpdate };
};
