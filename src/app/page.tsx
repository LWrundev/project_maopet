import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

import ExpertCard from "@/components/card/ExpertCard";
import ArticleCard from "@/components/card/ArticleCard";
import SwiperHomeHero from "@/components/SwiperHomeHero";
import ProductPreview from "./home/ProductPreview";

import expertTalk from "@/datas/expertTalk";
import articleData from "@/datas/articleData";

import { productRequest } from "@/lib/requests/productRequest";

export default async function Home() {
  const productList = await productRequest.getAll(4);
  console.log(productList);
  return (
    <>
      <section>
        <div className={clsx("container", "py-lg-68 py-md-48 py-24")}>
          <SwiperHomeHero />
        </div>
      </section>
      <main className={clsx("py-lg-100 py-48")}>
        <section className="mb-lg-100 container mb-80">
          <h2 className="mb-lg-48 mb-40 text-center">毛孩好生活特輯</h2>
          <div className="row flex-lg-wrap shadow-container mb-24 flex-nowrap overflow-auto">
            <ProductPreview productList={productList} />
          </div>
          <div className="d-flex justify-content-center">
            <Link
              href="/productlist"
              className={clsx(
                "d-inline-flex align-items-center gap-4",
                "fw-bold btn btn-pm-4 rounded-pill py-12 ps-20 pe-12 text-white",
              )}
            >
              <span className="fs-lg-20">選購去</span>
              <span className="fs-20 fs-lg-28" style={{ lineHeight: 0 }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="#fff"
                  viewBox="0 0 256 256"
                >
                  <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                </svg>
              </span>
            </Link>
          </div>
        </section>
        <section className="mb-lg-100 container mb-80">
          <h2 className="mb-lg-48 mb-40 text-center">毛孩系列</h2>
          <div className="row g-32">
            <div className="col-md-6 col-12">
              <div className="ratio ratio-1x1">
                <Image
                  src="/images/image-photo/index-paw-dog.png"
                  alt="毛孩系列"
                  width={320}
                  height={320}
                  className={clsx("object-fit-contain")}
                />
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div
                className={clsx(
                  "d-flex flex-column align-items-center justify-content-center h-100",
                  "gap-md-12 gap-8",
                )}
              >
                <p className={clsx("fw-bold text-pm-4", "h6 fs-md-24 mb-md-4")}>
                  日常的雙人舞
                </p>
                <span className="fs-md-20">
                  打開餵食器，牠就準時跑來等候那聲「滴答」
                </span>
                <span className="fs-md-20">
                  洗完澡後趴在跳台曬太陽，小爪子隨著音樂晃動
                </span>
                <span className="fs-md-20">
                  這就是我們的日常，一起生活的默契與節奏
                </span>
                <div className="d-flex justify-content-center mt-12">
                  <Link
                    href="/"
                    className={clsx(
                      "d-inline-flex align-items-center gap-4",
                      "fw-bold btn btn-pm-4 rounded-pill py-12 ps-20 pe-12 text-white",
                    )}
                  >
                    <span className="fs-lg-20">看更多新品</span>
                    <span className="fs-20 fs-lg-28" style={{ lineHeight: 0 }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="#fff"
                        viewBox="0 0 256 256"
                      >
                        <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="container">
          <h2 className="mb-lg-48 mb-40 text-center">陪伴系列</h2>
          <div className="row g-32 flex-md-row-reverse">
            <div className="col-md-6 col-12">
              <div className="ratio ratio-1x1">
                <Image
                  src="/images/image-photo/index-paw-cat.png"
                  alt="毛孩系列"
                  width={320}
                  height={320}
                  className={clsx("object-fit-contain")}
                />
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div
                className={clsx(
                  "d-flex flex-column align-items-center justify-content-center h-100",
                  "gap-md-12 gap-8",
                )}
              >
                <p className={clsx("fw-bold text-pm-4", "h6 fs-md-24 mb-md-4")}>
                  你的家，有我在
                </p>
                <span className="fs-md-20">
                  每天出門前，我會幫你整理毛髮，掛上名字項圈
                </span>
                <span className="fs-md-20">
                  你乖乖坐著，看我穿好鞋才跑向門口
                </span>
                <span className="fs-md-20">
                  毛孩不會說話，卻始終陪著你經歷生活的全部
                </span>
                <div className="d-flex justify-content-center mt-12">
                  <Link
                    href="/"
                    className={clsx(
                      "d-inline-flex align-items-center gap-4",
                      "fw-bold btn btn-pm-4 rounded-pill py-12 ps-20 pe-12 text-white",
                    )}
                  >
                    <span className="fs-lg-20">看更多新品</span>
                    <span className="fs-20 fs-lg-28" style={{ lineHeight: 0 }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="#fff"
                        viewBox="0 0 256 256"
                      >
                        <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
                      </svg>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <main className={clsx("py-lg-100 py-48")}>
        <section className="mb-lg-100 container mb-80">
          <h2 className="mb-lg-48 mb-40 text-center">懂生活，更懂毛孩</h2>
          <div className="row flex-lg-wrap scrollbar-cust flex-nowrap overflow-auto">
            {expertTalk.map((expert) => {
              return (
                <div className="col-md-6 col-lg-3 col-9" key={expert.id}>
                  <ExpertCard expert={expert} />
                </div>
              );
            })}
          </div>
        </section>
        <section className="container">
          <h2 className="mb-lg-48 mb-40 text-center">毛小孩也懂的生活品味</h2>
          <div className="row flex-lg-wrap shadow-container flex-nowrap overflow-auto">
            {articleData.map((article) => {
              return (
                <div className="col-md-6 col-lg-3 col-12" key={article.id}>
                  <ArticleCard article={article} />
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}
