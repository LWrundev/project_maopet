//-- local storage的請求邏輯

const FAV_KEY = "favList";

export const favRequest = {
  getAll: (): string[] => {
    return JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
  },
  add: (productId: string): void => {
    // -- 將favlist取出攤開 -> 加入新的商品ID -> 轉成字串存回LS
    const current = favRequest.getAll();
    const updated = [...current, productId];
    localStorage.setItem(FAV_KEY, JSON.stringify(updated));
  },
  remove: (productId: string): void => {
    //  --  原生方法的移除功能，是把LS的單一KEY移除，要移除單個value，則是用update的方式
    const current = favRequest.getAll();
    const updated = current.filter((id) => id !== productId);
    localStorage.setItem(FAV_KEY, JSON.stringify(updated));
  },
  clear: (): void => {
    //  -- 清空:將整個FAV_KEY全刪除
    localStorage.removeItem(FAV_KEY);
  },
  isFav: (productId: string): boolean => {
    return favRequest.getAll().includes(productId);
  },
};
