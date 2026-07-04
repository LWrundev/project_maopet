"use client";
import clsx from "clsx";

//-- 購物車金額的結算區 --

import { cartTotalPrice } from "@/slices/cartSlice";
import { useSelector } from "react-redux";

export default function CartSettle() {
  //- 抓處理好的總額
  const totalPrice = useSelector(cartTotalPrice);
  //- 自定義運費120，滿800免運
  const shippingFee = totalPrice >= 800 ? 0 : 120;

  return (
    <>
      <div className="rounded-4 border-sd-3 border border-2 bg-white p-20">
        <table className={clsx("ms-md-auto ms-0", "mb-20")}>
          <tbody>
            <tr>
              <th> 小計：</th>
              <td>
                $<span>{totalPrice.toLocaleString()}</span>
              </td>
            </tr>
            <tr>
              <th>運費：</th>
              <td>
                $<span>{shippingFee}</span>
              </td>
            </tr>
            <tr>
              <td colSpan={2}>
                <span className={clsx("text-black-5 fs-12 fs-lg-14")}>
                  宅配到府，運費$120。單筆消費滿$800 免運費。
                </span>
              </td>
            </tr>
            <tr>
              <th>總訂單金額：</th>
              <td>
                $
                <span className="fw-bold">
                  {(totalPrice + shippingFee).toLocaleString()}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
