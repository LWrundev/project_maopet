"use client";
import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperClass } from "swiper/types";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import clsx from "clsx";
import {
  ArrowCircleRightIcon,
  CaretLeftIcon,
  CaretRightIcon,
} from "@phosphor-icons/react";
import heroData from "@/datas/heroData";

export default function SwiperHomeHero() {
  const heroRef = useRef<SwiperClass | null>(null);
  return (
    <>
      <div className="position-relative">
        <Swiper
          modules={[Pagination, Autoplay]}
          onSwiper={(swiper) => {
            heroRef.current = swiper;
          }}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          observer={true}
          observeParents={true}
          pagination={{
            el: ".custom-page",
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} hero-bullet"></span>`;
            },
          }}
          className="rounded-4"
        >
          {heroData.map((item) => (
            <SwiperSlide key={item.id} className="hero-swiper-ratio">
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="100vw"
                className="object-fit-cover"
              />
              <div>
                <div
                  className={clsx(
                    "position-absolute",
                    "bottom-0 z-3",
                    "w-100",
                    "bg-opacity-50 bg-white",
                    "d-flex justify-content-between",
                    "align-items-center",
                    "ps-lg-100 pe-lg-40 ps-md-80 pe-md-20 px-8",
                    "py-lg-16 py-8",
                  )}
                >
                  <span className="h6 fs-md-24 fs-lg-32 fw-bold m-0">
                    {item.title}
                  </span>
                  <button
                    className={clsx(
                      "btn rounded-pill hover-bg-sd2 bg-white",
                      "d-flex align-items-center",
                    )}
                  >
                    <span className="fs-md-20 fs-lg-28 fw-bold me-4">
                      立即選購
                    </span>
                    <ArrowCircleRightIcon
                      weight="fill"
                      className="fs-24 fs-md-32 text-pm-4"
                      style={{ lineHeight: "0" }}
                    />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* {控制器} */}
        <div
          className={clsx(
            "navigation-wrapper",
            "d-flex justify-content-between align-items-center",
            "position-relative",
          )}
          style={{ minHeight: "40px" }}
        >
          <button
            type="button"
            onClick={() => heroRef.current?.slidePrev()}
            className={clsx("btn nav-icon", "fs-24 fs-md-32 fs-lg-40")}
          >
            <CaretLeftIcon />
          </button>
          <div
            className={clsx(
              "custom-page d-flex align-items-center justify-content-center flex-grow-1",
            )}
          ></div>
          <button
            type="button"
            onClick={() => heroRef.current?.slideNext()}
            className={clsx("btn nav-icon", "fs-24 fs-md-32 fs-lg-40")}
          >
            <CaretRightIcon />
          </button>
        </div>
      </div>
    </>
  );
}
