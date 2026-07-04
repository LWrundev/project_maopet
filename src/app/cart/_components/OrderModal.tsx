"use client";
import clsx from "clsx";
import { Modal } from "react-bootstrap";
import type { RootState } from "@/store";
import { useSelector } from "react-redux";
import { cartTotalPrice } from "@/slices/cartSlice";
import CartItemCard from "./CartItemCard";
import { CheckoutFormSchema } from "@/types/typeForm";

//--- 表單填寫後送出 - 跳出確認視窗

interface TypeOrderModal {
  showModal: boolean;
  setShowModal: (show: boolean) => void;
  tempOrder: CheckoutFormSchema | null;
  onSubmit: () => Promise<void> | void; //支援非同步且不帶參數的函式
  isSubmitting: boolean;
}

export default function OrderModal({
  showModal = false,
  setShowModal,
  tempOrder,
  onSubmit,
  isSubmitting,
}: TypeOrderModal) {
  // 從redux 取得購物車資料
  const cartData = useSelector((state: RootState) => state.cart.items);
  const totalPrice = useSelector(cartTotalPrice);

  return (
    <>
      <Modal show={showModal}>
        <Modal.Header>
          <Modal.Title>確認訂單資訊</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h2 className={clsx("fs-20 fs-md-24")}>收件人資料</h2>
          <table className="table-primary table-striped table align-top">
            <tbody>
              <tr>
                <th>姓名</th>
                <td>{tempOrder?.name}</td>
              </tr>
              <tr>
                <th>連絡電話</th>
                <td>{tempOrder?.phone}</td>
              </tr>
              <tr>
                <th>電子信箱</th>
                <td>{tempOrder?.email}</td>
              </tr>
              <tr>
                <th>收件地址</th>
                <td>{tempOrder?.address}</td>
              </tr>
              <tr>
                <th>付款方式</th>
                <td>{tempOrder?.payment_method}</td>
              </tr>
              <tr>
                <th>訂單備註</th>
                <td>{tempOrder?.note}</td>
              </tr>
            </tbody>
          </table>
          <h2 className={clsx("fs-20 fs-md-24")}>訂購項目</h2>
          <div>
            {cartData.map((cart) => (
              <CartItemCard item={cart} key={cart.id} />
            ))}
            {totalPrice >= 800 ? (
              <p className="fw-bold fs-20 text-end">
                訂單總額：$ <span>{totalPrice.toLocaleString()}</span>
              </p>
            ) : (
              <>
                <span>運費 $120 （滿$800免運）</span>
                <p className="fw-bold fs-20 text-end">
                  訂單總額：$ <span>{(totalPrice + 120).toLocaleString()}</span>
                </p>
              </>
            )}
          </div>
          <div className="d-flex gap-20">
            <button
              type="button"
              className={clsx("btn btn-outline-main w-50")}
              onClick={() => setShowModal(false)}
              disabled={isSubmitting}
            >
              取消
            </button>
            <button
              type="submit"
              className={clsx("btn btn-main w-50")}
              onClick={onSubmit}
              disabled={isSubmitting}
            >
              送出訂單
            </button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
