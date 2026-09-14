import clsx from "clsx";
import { notFound } from "next/navigation";
//--api
import { productRequest } from "@/lib/requests/productRequest";

import Breadcrumb from "./_components/Breadcrumb";
import ProductImgSwiper from "./_components/ProductImgSwiper";
import SelectArea from "./_components/SelectArea";
import ProductTabbed from "./_components/ProductTabbed";
import Recommen from "./_components/Recommen";

import FavBtn from "../../../components/button/FavBtn";
import { ProductDetail, ProductFull } from "@/types";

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
          alt: product.title,
          width: 400,
          height: 400,
        },
      ],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  let product: ProductDetail;

  try {
    product = await productRequest.getOne(id);
  } catch (error) {
    console.error("[ProductDetailPage] 商品資料載入失敗:", error);
    throw error;
  }

  // -- 抓取"推薦商品"
  let recommenList: ProductFull[] = [];
  try {
    recommenList = await productRequest.getRecommen(product.sub_category_id, 4);
  } catch (error) {
    console.error("[ProductDetailPage] 推薦商品載入失敗:", error);
    recommenList = [];
  }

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
                  <FavBtn productId={id} iconColor="text-pm-4" />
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
        {product && <Recommen recommenList={recommenList} />}
      </main>
    </>
  );
}
