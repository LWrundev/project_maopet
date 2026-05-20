"use client";
import clsx from "clsx";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "@/components/card/ProductCard";
import useFetch from "@/customHook/useFetch";
import { productRequest } from "@/utils/requstService";

export default function Recommen({ product }: Props) {
  const {
    data: recommenList,
    isLoading,
    isError,
  } = useFetch<Product[]>(productRequest.getAll, {
    _page: 1,
    _per_page: 4,
    subCategory: product.subCategory,
    id_ne: product.id,
  });

  console.log(`推薦:`, { recommenList });

  return (
    <>
      <h3
        className={clsx(
          "text-center",
          "fs-20 fs-lg-28 fw-bold",
          "mb-lg-24 mb-16",
        )}
      >
        你可能也想看
      </h3>
      <div>
        {isLoading ? (
          <p className="text-black-6 py-44 text-center">LOADING...</p>
        ) : isError || recommenList?.length === 0 ? (
          <p className={clsx("text-black-6 fs-lg-20 py-44 text-center")}>
            查無符合條件的資料
          </p>
        ) : (
          <Swiper
            slidesPerView={1.2}
            spaceBetween={24}
            breakpoints={{
              768: { slidesPerView: 2 },
              992: { slidesPerView: 4 },
            }}
          >
            {recommenList?.map((list: Product) => (
              <SwiperSlide key={list.id} className="pb-8">
                <ProductCard product={list} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </>
  );
}
