import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "@/slices/cartSlice";
import favReducer from "@/slices/favSlice";

// - 用於 useSelector 的讀取
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    fav: favReducer,
  },
});

// - 整個 redux-store 狀態( store.getState ) 的型別，用在useSelector
export type RootState = ReturnType<typeof store.getState>;

// - store.dispatch 的型別，用在 useDispatch
export type AppDispatch = typeof store.dispatch;
