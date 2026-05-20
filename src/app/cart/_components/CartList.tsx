"use client";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { cartTotalPrice } from "@/slices/cartSlice";
import CartItemCard from "./CartItemCard";

import { useUpdateAction } from "@/customHook/useUpdateAction";
import { useClearCart } from "@/customHook/useClearCart";

//🐱-* 負責顯示購物車商品列表，
//-* 傳遞更新購物車的邏輯props給卡片元件 -
// --- useUpdateAction: onDeleteCart, onQtyUpdateDebounce

export default function CartList() {
  //- 抓購物車資料
  const cartData = useSelector((state: RootState) => state.cart.items);
  //- 抓處理好的總額
  const totalPrice = useSelector(cartTotalPrice);
  //- 自定義運費120，滿800免運
  const shippingFee = totalPrice >= 800 || totalPrice === 0 ? 0 : 120;
  //- 狀態管理
  const { status, error } = useSelector((state: RootState) => state.cart);

  // Update Cart邏輯
  const { onDeleteCart, onQtyUpdateDebounce } = useUpdateAction();
  //清空購物車
  const onClearCart = useClearCart();
  return (
    <>
      {status === "loading" && (
        <div className="">
          <div
            className={clsx(
              "position-fixed start-0 top-0 z-3",
              "d-flex justify-content-center align-items-center",
              "h-100 w-100",
              "bg-opacity-50 bg-white",
            )}
          >
            <div className={clsx("spinner-border text-primary")} role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      )}
      <div className="d-flex mb-16">
        <button
          type="button"
          className={clsx("btn btn-outline-main", "ms-auto")}
          onClick={onClearCart}
          disabled={cartData.length === 0}
        >
          清空購物車
        </button>
      </div>
      <div className="d-flex flex-column bg-pm-3 rounded-4 mb-20 gap-12 p-16">
        {cartData.length === 0 && (
          <div className="d-flex flex-column justify-content-center align-items-center">
            <Image
              src="/images/cart-dog.png"
              alt="cart is empty"
              width={512}
              height={384}
              className="img-fluid"
            />

            <Link
              href="/productlist"
              className={clsx("btn btn-outline-main btn-sm", "p-12")}
            >
              購物車空空，來看看有甚麼適合毛寶貝的！
            </Link>
          </div>
        )}
        {cartData?.map((cart) => (
          <CartItemCard
            item={cart}
            key={cart.id}
            onDelete={onDeleteCart}
            onQtyUpdate={onQtyUpdateDebounce}
            showAction
            showLink
          />
        ))}
      </div>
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
