"use client";
import { useParams } from "next/navigation";
import clsx from "clsx";
//--api
import useFetch from "@/customHook/useFetch";
import { categoryRequest, productRequest } from "@/utils/requstService";

import Breadcrumb from "./_components/Breadcrumb";
import ProductImgSwiper from "./_components/ProductImgSwiper";
import SelectArea from "./_components/SelectArea";
import ProductTabbed from "./_components/ProductTabbed";
import Recommen from "./_components/Recommen";
import { HeartStraightIcon } from "@phosphor-icons/react";
export default function ProductDetail() {
  const params = useParams();

  const {
    data: product,
    isLoading,
    isError,
  } = useFetch<Product>(productRequest.getOne, { id: params.id });
  //抓取分類名稱對照
  const { data: category } = useFetch<NavData>(categoryRequest.getAll);
  const mainCat = category?.categories.find(
    (cat: CatData) => cat.id === product?.mainCategory,
  );
  const subCat = category?.subCategories.find(
    (scat: SubCatData) => scat.id === product?.subCategory,
  );

  return (
    <>
      <main className="py-lg-36 py-12">
        {isLoading ? (
          <p>載入中載入中載入中載入中載入中</p>
        ) : isError ? (
          <p>~~~錯誤~~~</p>
        ) : (
          <>
            <section className="container">
              {product && (
                <Breadcrumb
                  product={product}
                  mainCat={mainCat}
                  subCat={subCat}
                />
              )}
            </section>

            <section className="container mb-40">
              <div className="row gy-28">
                <div className="col-lg-6 col-12">
                  <ProductImgSwiper product={product} />
                </div>
                <div className="col-lg-6 col-12">
                  <div
                    className={clsx(
                      "mb-28 pb-16",
                      "border-bottom border-black-2 border-2",
                    )}
                  >
                    <div
                      className={clsx(
                        "d-flex justify-content-between align-items-center",
                        "gap-lg-40 gap-24",
                        "mb-4 py-4",
                      )}
                    >
                      <h1
                        className={clsx(
                          "h5 fs-lg-32",
                          "text-pm-4 fw-bold",
                          "m-0",
                        )}
                      >
                        {product?.title}
                      </h1>
                      <button type="button" className="btn btn-icon">
                        <HeartStraightIcon className="fs-24 fs-lg-40" />
                      </button>
                    </div>
                    {product?.activity.length != 0 && (
                      <div className="d-flex gap-12">
                        {/* {活動標籤} */}
                        {product?.activity.map((e) => (
                          <div
                            key={e.id}
                            className={clsx(
                              "badge rounded-pill bg-sd-3",
                              "fs-14 text-pm-5",
                            )}
                          >
                            {e.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {product && <SelectArea product={product} />}
                </div>
              </div>
            </section>
            <section className="rounded-5 container">
              {product && <ProductTabbed product={product} />}
            </section>
            <section className="py-lg-32 container py-16">
              {product && <Recommen product={product} />}
            </section>
          </>
        )}
      </main>
    </>
  );
}
