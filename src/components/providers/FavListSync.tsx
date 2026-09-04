// 存取我的最愛的資料，並餵給redux
// - localStorage 是同步請求，
//      並且不會 throw error，
//      所以不用async/await、try/catch0
"use client";

import { useAppDispatch } from "@/customHook/useReduxHooks";
import { favRequest } from "@/lib/local/favRequest";
import { setFav } from "@/slices/favSlice";
import { useEffect } from "react";

export default function FavListSync() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const favData = favRequest.getAll();
    dispatch(setFav(favData));
  }, [dispatch]);

  return null;
}
