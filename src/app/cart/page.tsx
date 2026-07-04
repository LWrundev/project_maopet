import clsx from "clsx";

import CartList from "./_components/CartList";
import OrderForm from "./_components/OrderForm";
import CartSettle from "./_components/CartSettle";

// -- 購物車頁面 --
// - 購物車資料使用cilent請求，由redux管理

// -⭐- title設定
export const metadata = {
  title: "購物車列表",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Cart() {
  return (
    <>
      <section className="py-lg-24 container py-12">
        <h1
          className={clsx("fs-20 fs-lg-28 fw-bold text-pm-4 m-0 text-center")}
        >
          購物車
        </h1>
      </section>
      <section className="container py-12">
        <div className="row gap-20">
          <div className="col-md-10 col-lg-8 col-12 mx-auto">
            <CartList />
          </div>
          <div className="col-md-10 col-lg-8 col-12 mx-auto">
            <CartSettle />
          </div>
        </div>
      </section>
      <section className="container">
        <div className="row">
          <div className="col col-md-8 col-lg-6 mx-auto">
            <OrderForm />
          </div>
        </div>
      </section>
    </>
  );
}
