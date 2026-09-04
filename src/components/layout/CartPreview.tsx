// - navbar => 購物車icon裡的 dropdown內容
"use client";
import clsx from "clsx";
import { useAppSelector } from "@/customHook/useReduxHooks";
import Image from "next/image";
import Link from "next/link";
export default function CartPreview() {
  const cartData = useAppSelector((state) => state.cart.items);

  console.log(cartData);
  return (
    <>
      <section>
        {cartData.map((cart) => {
          return (
            <>
              <div
                className={clsx(
                  "card hover-bg-sd2 bg-pm-1 bg-opacity-75",
                  "rounded-0 border-0",
                )}
              >
                <div className="card-body py-8">
                  <div className="row">
                    <div className="col-2">
                      <div className="ratio ratio-1x1">
                        <Image
                          src={cart.image}
                          alt={cart.product_title}
                          layout="fill"
                          className="object-fit-cover"
                        ></Image>
                      </div>
                    </div>
                    <div className={clsx("col-8", "d-flex align-items-center")}>
                      <Link
                        href={`productdetail/${cart.products_id}`}
                        className="fw-bold stretched-link"
                      >
                        {cart.product_title}
                      </Link>
                    </div>
                    <div className={clsx("col-2", "d-flex align-items-center")}>
                      <span>${cart.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      </section>
    </>
  );
}
