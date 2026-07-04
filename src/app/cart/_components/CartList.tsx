"use client";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setError } from "@/slices/cartSlice";
import CartItemCard from "./CartItemCard";

import { useUpdateAction } from "@/customHook/useUpdateAction";
import { useClearCart } from "@/customHook/useClearCart";

//🐱-* 負責顯示購物車商品列表，
//-* 傳遞更新購物車的邏輯props給卡片元件 -
// --- useUpdateAction: onDeleteCart, onQtyUpdateDebounce

export default function CartList() {
  //- 抓購物車資料
  const cartData = useSelector((state: RootState) => state.cart.items);

  //- 請求狀態管理
  const { status, error } = useSelector((state: RootState) => state.cart);

  // Update Cart邏輯
  const { onDeleteCart, onQtyUpdateDebounce } = useUpdateAction();
  //清空購物車
  const onClearCart = useClearCart();

  const dispatch = useDispatch();

  if (status === "loading") {
    return (
      <>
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
          <div className="d-flex mb-16">
            <button
              type="button"
              className={clsx("btn btn-outline-main", "ms-auto")}
              onClick={onClearCart}
              disabled
            >
              清空購物車
            </button>
          </div>
          <div className="bg-pm-3 rounded-4 p-16">
            <Image
              src="/images/cart-dog.png"
              alt="cart is empty"
              width={512}
              height={384}
              className="img-fluid"
            />
          </div>
        </div>
      </>
    );
  }
  if (status === "fail") {
    dispatch(setError("購物車資料被搗蛋鬼吃掉了！請稍後再試"));

    return (
      <>
        <div className="">
          <div className="d-flex mb-16">
            <button
              type="button"
              className={clsx("btn btn-outline-main", "ms-auto")}
              onClick={onClearCart}
              disabled
            >
              清空購物車
            </button>
          </div>
          <div className="bg-pm-3 rounded-4 p-16">
            <Image
              src="/images/cart-dog.png"
              alt="cart is empty"
              width={512}
              height={384}
              className="img-fluid"
            />
            <div className="bg-dark rounded-3 d-flex align-items-center justify-content-center p-12">
              <p className="fw-bold text-danger m-0 text-center">{error}</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (cartData.length === 0) {
    return (
      <>
        <div className="d-flex mb-16">
          <button
            type="button"
            className={clsx("btn btn-outline-main", "ms-auto")}
            onClick={onClearCart}
            disabled
          >
            清空購物車
          </button>
        </div>
        <div className="d-flex flex-column bg-pm-3 rounded-4 gap-12 p-16">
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
        </div>
      </>
    );
  } else {
    return (
      <>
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
        <div className="d-flex flex-column bg-pm-3 rounded-4 gap-12 p-16">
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
      </>
    );
  }
}
