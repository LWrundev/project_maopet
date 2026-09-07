// - 【我的最愛】清單總覽

"use client";

import { useAppSelector } from "@/customHook/useReduxHooks";
import { selectFavIds } from "@/slices/favSlice";

export default function FavList() {
  const favIds = useAppSelector(selectFavIds);
  // console.log(favIds);
  return <>asdsad</>;
}
