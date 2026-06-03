"use client";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ShoppingCartIcon, HeartStraightIcon } from "@phosphor-icons/react";
interface ProductCardProp {
  product: Product;
}
export default function ProductCard({ product }: ProductCardProp) {
  return (
    <>
      <div
        className={clsx(
          "card rounded-4 border-pm-3 h-100 border-2 bg-white",
          "position-relative",
          "card-hover",
        )}
      >
        {product.tags && (
          <div
            className={clsx(
              "position-absolute z-3 m-20",
              "badge text-bg-sd-3 rounded-pill",
              "fs-14",
            )}
          >
            {product.tags.label}
          </div>
        )}

        <button
          type="button"
          className={clsx(
            "position-absolute",
            "end-0 z-3 m-20",
            "btn p-lg-8 p-12",
            "bg-opacity-50 bg-white",
            "rounded-circle",
          )}
        >
          <HeartStraightIcon size={32} className={clsx("fs-24 fs-lg-32")} />
        </button>
        <div className="card-body p-12">
          <div className="ratio ratio-1x1 rounded-3 mb-8 overflow-hidden">
            <Image
              src={product.mainImage}
              alt={product.title}
              width={233}
              height={240}
              className="object-fit-cover"
            />
          </div>
          <div className="">
            <Link
              href={`/productdetail/${product.id}`}
              className="stretched-link text-decoration-none"
            >
              <p className={clsx("fw-bold mb-4")}>{product.title}</p>
            </Link>
          </div>
        </div>
        <div className="card-footer rounded-4 border-0 bg-white">
          <div className="d-flex justify-content-between align-items-center">
            <div className="">
              <span>NT$</span>
              <span className="text-pm-4 fw-bold">
                {(product.skus[0].price ?? 0).toLocaleString()}
              </span>
            </div>
            <button type="button" className={clsx("btn btn-icon z-3 p-8")}>
              <ShoppingCartIcon className={clsx("fs-24 fs-lg-32")} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
