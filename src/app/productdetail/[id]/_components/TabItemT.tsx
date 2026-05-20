"use client";

import clsx from "clsx";
import { ListStarIcon } from "@phosphor-icons/react";
export default function TabItemT({ product }: Props) {
  return (
    <>
      <div className="d-flex align-items-center mb-lg-24 mb-12">
        <ListStarIcon className={clsx("fs-24 text-pm-4")} />
        <h6 className={clsx("fw-bold fs-lg-20", "m-0")}>產品規格</h6>
      </div>
      <table>
        <tbody>
          <tr className="d-flex flex-column flex-lg-row">
            <th>適用對象</th>
            <td>{product.spec.applicable}</td>
          </tr>
          <tr className="d-flex flex-column flex-lg-row">
            <th>包裝參考體積</th>
            <td>{product.spec.packagingSize}</td>
          </tr>
          <tr className="d-flex flex-column flex-lg-row">
            <th>產地</th>
            <td>{product.spec.origin}</td>
          </tr>
          <tr className="d-flex flex-column flex-lg-row">
            <th>保固／有效期限</th>
            <td>{product.spec.validityPeriod}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
