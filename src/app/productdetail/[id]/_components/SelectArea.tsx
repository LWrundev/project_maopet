"use client";
import clsx from "clsx";
import { PlusIcon, MinusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useAddToCart } from "@/customHook/useAddToCart";
import { ProductDetail } from "@/types";

export default function SelectArea({ product }: { product: ProductDetail }) {
  // - 依price 整理 product的順序，確保列表是由小到大排列
  const sortSkus = [...product.product_skus].sort((a, b) => a.price - b.price);

  const [selectedSku, setSelectedSku] = useState(sortSkus[0]);
  const [qty, setQty] = useState(1);

  // + / - 按鈕
  const handleQtyChange = (num: number) => {
    //宣告選擇的數量
    const newQty = qty + num;
    // 如果數量大於1，且低於庫存，就加進快取
    if (newQty >= 1 && newQty <= selectedSku.stock) {
      setQty(newQty);
    }
  };
  //  + / - 手動
  const handleInputQty = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value: number = parseInt(e.target.value);
    // -- 1.判斷value若小於1 或不是數字，那qty為1;
    // -- 2.判斷value大於庫存，那qty等於庫存
    if (value < 1 && isNaN(value)) {
      setQty(1);
    } else if (value > selectedSku.stock) {
      setQty(selectedSku.stock);
    } else {
      setQty(value);
    }
  };

  // post cart
  const addToCart = useAddToCart();
  const handelCart = async () => {
    await addToCart(selectedSku, qty);
  };

  return (
    <>
      <div className={clsx("mb-36")}>
        <p className={clsx("fs-16 text-pm-4 fw-bold", "mb-12")}>規格</p>
        <ul className={clsx("d-flex flex-column list-unstyled gap-12")}>
          {/* {選擇規格} */}
          {sortSkus.map((sku) => (
            <li key={sku.id}>
              <button
                type="button"
                className={clsx(
                  "btn btn-select",
                  "rounded-pill",
                  selectedSku.id === sku.id && "active",
                )}
                onClick={() => {
                  setSelectedSku(sku);
                  setQty(1);
                }}
              >
                {sku.title}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div
        className={clsx(
          "d-flex justify-content-between align-items-center",
          "mb-32 pb-8",
        )}
      >
        {/* {選擇規格 - 改變價格 / 庫存 / 數量 - post to cart-api} */}
        <h2 className={clsx("h6 fw-bold")}>
          NT$ <span>{selectedSku.price.toLocaleString()}</span>
        </h2>
        <p className={clsx("text-black-8 fs-14")}>
          庫存 <span>{selectedSku.stock}</span> 件
        </p>
      </div>
      <div className={clsx("mb-32")}>
        <p className={clsx("fs-16 text-pm-4 fw-bold")}>數量</p>
        <div className="d-flex align-items-center gap-8">
          <button
            type="button"
            className={clsx("btn btn-main", "rounded-circle p-8")}
            onClick={() => handleQtyChange(-1)}
            disabled={qty <= 1}
          >
            <MinusIcon className={clsx("fs-24")} style={{ lineHeight: "0" }} />
          </button>
          <input
            type="number"
            className="quantity-input"
            value={qty}
            onChange={handleInputQty}
          />
          <button
            type="button"
            className={clsx("btn btn-main", "rounded-circle p-8")}
            onClick={() => handleQtyChange(1)}
            disabled={qty >= selectedSku.stock}
          >
            <PlusIcon className={clsx("fs-24")} style={{ lineHeight: "0" }} />
          </button>
        </div>
        {qty >= selectedSku.stock && (
          <div className="position-relative">
            <span className="position-absolute text-danger fs-14">
              選擇數量已達庫存上限
            </span>
          </div>
        )}
      </div>
      <div className={clsx("d-flex gap-24")}>
        <button
          type="button"
          className={clsx(
            "btn btn-outline-main rounded-pill",
            "w-50",
            "fw-bold fs-14",
          )}
          onClick={handelCart}
          disabled={selectedSku.stock === 0}
        >
          {selectedSku.stock === 0 ? "尚無庫存" : "加入購物車"}
        </button>
        <button
          type="button"
          className={clsx("btn btn-main rounded-pill", "w-50", "fw-bold fs-14")}
          disabled={selectedSku.stock === 0}
        >
          {selectedSku.stock === 0 ? "尚無庫存" : "直接購買"}
        </button>
      </div>
    </>
  );
}
