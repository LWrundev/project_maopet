"use client";

import clsx from "clsx";
import { NotePencilIcon } from "@phosphor-icons/react";

export default function TabItemF({ product }: Props) {
  return (
    <>
      <div className="d-flex align-items-center mb-lg-24 mb-12">
        <NotePencilIcon className={clsx("fs-24 text-pm-4")} />
        <h6 className={clsx("fw-bold fs-lg-20", "m-0")}>產品說明</h6>
      </div>
      <ul className="list-unstyled fs-14 fs-md-16">
        {product.description.map((des, index) => (
          <li key={index}>
            <span>{des}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
