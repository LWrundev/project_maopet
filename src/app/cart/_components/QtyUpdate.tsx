"use client";
import clsx from "clsx";
import { useState } from "react";
import { PlusIcon, MinusIcon } from "@phosphor-icons/react";

interface TypeQtyUpdate {
  cart: {
    id: string;
    quantity: number;
  };
  onQtyUpdate: (id: string, newQty: number, oldQty: number) => void;
}

export function QtyUpdate({ cart, onQtyUpdate }: TypeQtyUpdate) {
  //-- 即時更新UI
  const [tempQty, setTempQty] = useState(cart.quantity);

  //-- 統一處理更新請求
  const updateQty = (newQty: number) => {
    //-- 如果更改的數量小於1，或是沒有變，就結束判斷
    if (newQty < 1 || newQty === cart.quantity) {
      setTempQty(cart.quantity);
      return;
    }
    //-- 將更改的資料傳給hook去發patch
    onQtyUpdate(cart.id, newQty, cart.quantity);
  };

  //-- 控制按鈕的加減
  const changeQty = (step: number) => {
    const nextQty = tempQty + step;
    //-- 攔截: 數量大於 1 時才能觸發更新
    if (nextQty >= 1) {
      setTempQty(nextQty);
      updateQty(nextQty);
    }
  };

  //-- 控制手動更改input，只改UI，不發API
  const handleInputQty = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (isNaN(value)) {
      setTempQty(0);
      return;
    }
    setTempQty(value);
  };
  //--- 失去焦點: 離開input後才觸發API
  const handelBlur = () => {
    updateQty(tempQty);
  };

  return (
    <>
      <button
        type="button"
        className={clsx("btn btn-main", "rounded-circle p-4")}
        style={{ lineHeight: "0" }}
        onClick={() => changeQty(-1)}
        disabled={tempQty <= 1}
      >
        <MinusIcon className={clsx("fs-16")} style={{ lineHeight: "0" }} />
      </button>
      <input
        type="number"
        className="quantity-input fs-20"
        value={tempQty === 0 ? "" : tempQty}
        onChange={handleInputQty}
        onBlur={handelBlur}
      />
      <button
        type="button"
        className={clsx("btn btn-main", "rounded-circle p-4")}
        style={{ lineHeight: "0" }}
        onClick={() => changeQty(1)}
      >
        <PlusIcon className={clsx("fs-16")} style={{ lineHeight: "0" }} />
      </button>
    </>
  );
}
