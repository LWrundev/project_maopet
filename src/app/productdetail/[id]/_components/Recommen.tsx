"use client";
import clsx from "clsx";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "@/components/card/ProductCard";

import { ProductFull } from "@/types";

export default function Recommen({
  recommenList,
}: {
  recommenList: ProductFull[];
}) {
  // - 如果沒有推薦商品，就直接不渲染這個區塊
  if (!recommenList || recommenList.length === 0) return null;

  return (
    <section className="py-lg-32 container py-16">
      <h3
        className={clsx(
          "text-center",
          "fs-20 fs-lg-28 fw-bold",
          "mb-lg-24 mb-16",
        )}
      >
        你可能也想看
      </h3>
      <Swiper
        slidesPerView={1.2}
        spaceBetween={24}
        breakpoints={{
          768: { slidesPerView: 2 },
          992: { slidesPerView: 4 },
        }}
      >
        {recommenList?.map((list) => (
          <SwiperSlide key={list.id} className="pb-8">
            <ProductCard product={list} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
