import clsx from "clsx";
import { notFound } from "next/navigation";
//--api
import { productRequest } from "@/lib/requests/productRequest";

import Breadcrumb from "./_components/Breadcrumb";
import ProductImgSwiper from "./_components/ProductImgSwiper";
import SelectArea from "./_components/SelectArea";
import ProductTabbed from "./_components/ProductTabbed";
import Recommen from "./_components/Recommen";
import { HeartStraightIcon } from "@phosphor-icons/react";
import { title } from "process";

interface PageProps {
  params: Promise<{ id: string }>;
}

// -⭐- title設定
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const product = await productRequest.getOne(id);

  return {
    title: `${product.title}－商品詳情`,
    openGraph: {
      title: `${product.title}－毛適家`,
      description: product.description?.[0],
      images: [
        {
          url: product.main_image,
        },
      ],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await productRequest.getOne(id);
  // -- 抓取"推薦商品"
  const recommenList = await productRequest.getRecommen(
    product.sub_category_id,
    4,
  );
  console.log(product);
  console.log(recommenList);

  return (
    <>
      <main className="py-lg-36 py-12">
        <section className="container">
          {product && <Breadcrumb product={product} />}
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
                    className={clsx("h5 fs-lg-32", "text-pm-4 fw-bold", "m-0")}
                  >
                    {product?.title}
                  </h1>
                  <button type="button" className="btn btn-icon">
                    {/* <HeartStraightIcon className="fs-24 fs-lg-40" /> */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      fill="#000"
                      viewBox="0 0 256 256"
                      className="fs-24 fs-lg-40"
                    >
                      <path d="M223,57a58.07,58.07,0,0,0-81.92-.1L128,69.05,114.91,56.86A58,58,0,0,0,33,139l89.35,90.66a8,8,0,0,0,11.4,0L223,139a58,58,0,0,0,0-82Zm-11.35,70.76L128,212.6,44.3,127.68a42,42,0,0,1,59.4-59.4l.2.2,18.65,17.35a8,8,0,0,0,10.9,0L152.1,68.48l.2-.2a42,42,0,1,1,59.36,59.44Z"></path>
                    </svg>
                  </button>
                </div>
                {product?.product_sub_event_join.length != 0 && (
                  <div className="d-flex gap-12">
                    {/* {活動標籤} */}
                    {product?.product_sub_event_join.map((e) => (
                      <div
                        key={e.sub_event.path}
                        className={clsx(
                          "badge rounded-pill bg-sd-3",
                          "fs-14 text-pm-5",
                        )}
                      >
                        {e.sub_event.title}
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
          {product && <Recommen recommenList={recommenList} />}
        </section>
      </main>
    </>
  );
}
