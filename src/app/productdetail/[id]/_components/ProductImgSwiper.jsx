"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Thumbs, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/navigation";

import Image from "next/image";

export default function ProductImgSwiper({ product }) {
  const [thumb, setThumb] = useState(null);

  const imageArr = [product.main_image, ...product.sub_images];
  console.log("imageArr", imageArr);

  return (
    <>
      <div>
        {/* {主圖片區} */}
        <Swiper
          modules={[Thumbs, EffectFade]}
          thumbs={{ swiper: thumb }}
          grabCursor={true}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          className="rounded-4 mb-lg-24 mb-16"
        >
          {imageArr.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="ratio ratio-1x1">
                <Image
                  src={img}
                  alt={`${product.title}-${index + 1}`}
                  width={348}
                  height={348}
                  className="object-fit-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* {下面的圖片控制器} */}
        <Swiper
          modules={[Thumbs]}
          watchSlidesProgress
          onSwiper={setThumb}
          slidesPerView={4}
          spaceBetween={12}
          breakpoints={{
            992: { spaceBetween: 24 },
          }}
        >
          {imageArr.map((img, index) => (
            <SwiperSlide key={index} className="thumb-control">
              <div className="ratio ratio-1x1">
                <Image
                  src={img}
                  alt={`${product.title}-${index + 1}`}
                  width={80}
                  height={80}
                  className="object-fit-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
