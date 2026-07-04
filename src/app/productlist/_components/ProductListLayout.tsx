"use client";
import clsx from "clsx";
import Link from "next/link";
import ProductCard from "@/components/card/ProductCard";
import { ProductFull } from "@/types";

//- 渲染商品卡片
export default function ProductListLayout({
  productData,
  currentPage,
}: {
  productData: ProductFull[];
  currentPage: number;
}) {
  const totalData = productData.length;
  return (
    <>
      {
        //只在第一頁顯示
        currentPage === 1 && (
          <div className="mb-32">
            <h2
              className={clsx("mb-lg-12", "text-pm-4 fw-bold fs-20 fs-lg-40")}
            >
              天然食光・毛孩的日常饗宴
            </h2>
            <p className="text-black-9 fs-lg-20 m-0">
              從每日正餐到獎勵小點，每一口都是對毛孩的疼愛。毛適家寵物電商嚴選天然無添加的優質飼料與主食罐，並搭配各式營養零食，讓毛孩吃得開心、吃得健康。我們相信，毛孩的飲食應該像家人一樣被細心對待，用真食材守護牠的每一天。
            </p>
          </div>
        )
      }
      <p className="mb-lg-24 mt-0 mb-12">
        共<span className="fw-bold mx-4">{totalData}</span>項商品
      </p>
      <div className="row gy-24">
        {totalData <= 0 && (
          <div className="col">
            <p
              className={clsx(
                "text-black-5 fw-bold text-center",
                "fs-24",
                "m-0",
              )}
            >
              您查詢的關鍵字 / 類別
            </p>
            <p
              className={clsx(
                "text-black-5 fw-bold text-center",
                "fs-24",
                "m-0",
              )}
            >
              目前沒有符合條件的商品
            </p>
          </div>
        )}
        {totalData > 0 &&
          productData.map((product) => (
            <div className="col-lg-4 col-6" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
      </div>
    </>
  );
}
