"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import clsx from "clsx";
import dayjs from "dayjs";

import { CheckoutFormSchema, PAYMENT_OPTIONS } from "@/types/typeForm";
import InputText from "@/components/form/InputText";
import Select from "@/components/form/Select";
import TextArea from "@/components/form/TextArea";
import OrderModal from "./OrderModal";
import { useAppSelector } from "@/customHook/useReduxHooks";
import { cartTotalPrice } from "@/slices/cartSlice";
import { orderRequestClient } from "@/lib/requests/orderRequestClient";
import { useClearCart } from "@/customHook/useClearCart";

export default function OrderForm() {
  // 表單設定
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormSchema>({
    resolver: zodResolver(CheckoutFormSchema), //-- 引入zod驗證邏輯
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      payment_method: "信用卡",
      note: "",
    },
    mode: "all",
  });
  //購物車資料與總額
  const cartData = useAppSelector((state) => state.cart.items);
  const TotalPrice = useAppSelector(cartTotalPrice);
  const finalPrice = TotalPrice >= 800 ? TotalPrice : TotalPrice + 120;

  // 暫存表單資料
  const [tempOrder, setTempOrder] = useState<CheckoutFormSchema | null>(null);
  // [ 訂單確認 modal ] 的開關
  const [showModal, setShowModal] = useState(false);

  // <form>裡套用 - handleSubmit(onOrderCheck)，用來暫存資料，而不是直接送出
  const onOrderCheck = (data: CheckoutFormSchema) => {
    setTempOrder(data);
    setShowModal(true);
  };

  // isFinalSubmitting: 控制資料是否能被POST，
  // -- 原本 isSubmitting 處理的是 form 本身的資料輸送，而這次另外用modal送資料，所以要自定義一個開關
  const [isFinalSubmitting, setIsFinalSubmitting] = useState(false);

  const onClearCart = useClearCart();
  // - 正式將order資料 POST
  const onSubmit = async () => {
    // 檢查 :沒有表單資料就取消
    if (!tempOrder) return;

    try {
      setIsFinalSubmitting(true);
      // - 制定POST的data內容
      const timestamp = dayjs().format("YYYYMMDDHHmmss");

      const orderInfo = {
        ...tempOrder,
        order_no: `ORD${timestamp}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
        order_price: finalPrice,
        payment_status: "pending",
        shipping_status: "pending",
      };
      await orderRequestClient.postNew(orderInfo, cartData);

      // - POST完成後，清空購物車並關閉modal
      onClearCart();
      setShowModal(false);
    } catch (error) {
      // console.log("😭", error);
    } finally {
      setIsFinalSubmitting(false);
    }
  };
  return (
    <>
      {cartData.length === 0 ? (
        <p className="text-pm-4 fw-bold m-0 pt-20 text-center">
          把商品加進購物車，填寫收件資料，即刻下單🐱
        </p>
      ) : (
        <p className="text-pm-4 fw-bold m-0 pt-20 text-center">
          挑好了嗎？填寫收件資料，即刻下單🐱
        </p>
      )}

      <form
        onSubmit={handleSubmit(onOrderCheck)}
        className={clsx("form", "py-36")}
      >
        <div className={clsx("d-flex flex-column gap-md-20 mb-24 gap-4")}>
          <InputText
            name="name"
            label="姓名"
            type="text"
            register={register}
            errors={errors}
          />
          <InputText
            name="phone"
            label="行動電話"
            type="tel"
            register={register}
            errors={errors}
          />
          <InputText
            name="email"
            label="電子信箱"
            type="email"
            register={register}
            errors={errors}
          />
          <InputText
            name="address"
            label="收件地址"
            type="text"
            register={register}
            errors={errors}
          />
          <Select
            label="付款方式"
            name="payment_method"
            options={PAYMENT_OPTIONS}
            register={register}
            errors={errors}
          />
          <TextArea
            label="訂單備註（選填）"
            name="note"
            placeholder="備註限50字以內"
            register={register}
            errors={errors}
          />
        </div>
        <button
          type="submit"
          className={clsx("btn btn-main w-100")}
          disabled={isSubmitting || cartData.length === 0}
        >
          {cartData.length === 0 ? (
            <span>來去挑看選看🐱</span>
          ) : (
            <span>下單免登入</span>
          )}
        </button>
      </form>
      <OrderModal
        showModal={showModal}
        setShowModal={setShowModal}
        tempOrder={tempOrder}
        onSubmit={onSubmit}
        isSubmitting={isFinalSubmitting}
      />
    </>
  );
}
