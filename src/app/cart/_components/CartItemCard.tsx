"use client";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { TrashIcon } from "@phosphor-icons/react";
import { QtyUpdate } from "./QtyUpdate";
import { CartRedux } from "@/types";

//-- 購物車商品用的卡片，可選擇單純展示清單，不添加更改內容的功能(action)

interface TypeCartItem {
  item: CartRedux;
  onDelete?: (id: string) => void; // 可選 - 刪除邏輯
  onQtyUpdate?: (id: string, newQty: number, oldQty: number) => void; // 可選 - 數量更改邏輯
  showAction?: boolean; //是否要顯示刪除按鈕與數量按鈕，預設true
  showLink?: boolean;
}

export default function CartItemCard({
  item,
  onDelete,
  onQtyUpdate,
  showAction = true,
  showLink = true,
}: TypeCartItem) {
  const {
    id,
    product_title,
    title,
    price,
    image,
    weight,
    quantity,
    products_id,
  } = item;
  return (
    <>
      <div className="card position-relative border-0 p-12">
        {showAction && onDelete && (
          <button
            type="button"
            className={clsx(
              "position-absolute end-0 bottom-0",
              "m-12",
              "btn btn-icon",
            )}
            onClick={() => {
              onDelete(id);
            }}
          >
            <TrashIcon className={clsx("fs-24")} />
          </button>
        )}
        <div className="row">
          <div className="col-md-3 col-4">
            <div className="ratio ratio-1x1">
              <Image
                src={image}
                alt={`${product_title} - ${title}`}
                width={120}
                height={120}
                className="object-fit-cover"
              />
            </div>
          </div>
          <div className="col">
            <div className="card-body p-0">
              {showLink ? (
                <Link
                  href={`/productdetail/${products_id}`}
                  className={clsx("fs-16 fs-lg-20 fw-bold text-pm-4")}
                >
                  {product_title}
                </Link>
              ) : (
                <p className={clsx("fs-16 fs-lg-20 fw-bold text-pm-4")}>
                  {title}
                </p>
              )}

              <div className="d-lg-flex gap-24">
                <p className="m-0">
                  規格：
                  <span>{title}</span>
                </p>
                <p className="text-black-7 m-0">
                  單價：$ <span>{price}</span>
                </p>
              </div>
              <div className="d-lg-flex align-items-center gap-8">
                <span>購買數量：</span>
                {showAction && onQtyUpdate ? (
                  <QtyUpdate
                    key={item.quantity}
                    cart={item}
                    onQtyUpdate={onQtyUpdate}
                  />
                ) : (
                  <span>{quantity}</span>
                )}
              </div>
              <p className={clsx("fw-bold text-pm-4", "m-0")}>
                總價：$
                <span>{price * quantity}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
