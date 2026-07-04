"use client";

import clsx from "clsx";
import { WarningIcon } from "@phosphor-icons/react";
import { ProductDetail } from "@/types";
export default function TabItemS({ product }: { product: ProductDetail }) {
  return (
    <>
      <div className="d-flex align-items-center mb-lg-24 mb-12">
        <WarningIcon className={clsx("fs-24 text-pm-4")} />
        <h6 className={clsx("fw-bold fs-lg-20", "m-0")}>注意事項</h6>
      </div>
      <ul className="fs-14 fs-md-16">
        {product.notices?.map((noti, index) => (
          <li key={index}>
            <span>{noti}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
