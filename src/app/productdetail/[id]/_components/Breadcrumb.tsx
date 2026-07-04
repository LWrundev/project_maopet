"use client";
import Link from "next/link";

import { PawPrintIcon } from "@phosphor-icons/react";
import { ProductDetail } from "@/types";

export default function Breadcrumb({ product }: { product: ProductDetail }) {
  const mainCat = product.categories;
  const subCat = product.sub_categories;

  return (
    <nav aria-label="breadcrumb" className="mb-lg-40 mb-28">
      <ol className="breadcrumb">
        <PawPrintIcon
          weight="fill"
          className="fs-24 fs-lg-28 text-pm-3 me-lg-8 me-4"
        />
        <li className="breadcrumb-item">
          <Link href="/" className="fs-14 fs-lg-20 py-4">
            首頁
          </Link>
        </li>
        <li className="breadcrumb-item">
          <Link href={`/productlist?catId=${mainCat?.path}`}>
            <span className="fs-14 fs-lg-20 py-4">{mainCat?.title}</span>
          </Link>
        </li>
        <li className="breadcrumb-item">
          <Link href={`/productlist?catId=${subCat?.path}`}>
            <span className="fs-14 fs-lg-20 py-4">{subCat?.title}</span>
          </Link>
        </li>
        <li className="breadcrumb-item active">
          <span className="fs-14 fs-lg-20 fw-bold py-4">{product.title}</span>
        </li>
        {/* {mainCat && (
          <li className={`breadcrumb-item ${subCat ?? "active"}`}>
            {subCat ? (
              <Link
                href={`/productlist?catId=${mainCat.path}`}
                className="fs-14 fs-lg-20 py-4"
              >
                <span>{mainCat.title}</span>
              </Link>
            ) : (
              <span className="fs-14 fs-lg-20 fw-bold py-4">
                {mainCat.title}
              </span>
            )}
          </li>
        )}
        {subCat && (
          <li className="breadcrumb-item active" aria-current="page">
            <span className="fs-14 fs-lg-20 fw-bold py-4">{subCat.title}</span>
          </li>
        )}
        {!mainCat && (
          <li className="breadcrumb-item active" aria-current="page">
            <span className="fs-14 fs-lg-20 fw-bold py-4">所有產品</span>
          </li>
        )} */}
      </ol>
    </nav>
  );
}
