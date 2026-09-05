import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@/store";
import { FavType } from "@/types";

const initialState: FavType = {
  items: [],
};

const favSlice = createSlice({
  name: "fav",
  initialState,
  reducers: {
    // 加入、移除 → 傳一個 id 進來
    addFav: (state, action: PayloadAction<string>) => {
      state.items.push(action.payload);
    },
    removeFav: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((id) => id !== action.payload);
    },
    // - 同步localStorage的內容→ 傳整個陣列進來
    setFav: (state, action: PayloadAction<string[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addFav, removeFav, setFav } = favSlice.actions;

export const selectFavIds = (state: RootState) => state.fav.items;

export default favSlice.reducer;
