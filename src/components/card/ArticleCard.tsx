"use client";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
interface ArticleCardProps {
  article: Article;
}
export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <>
      <div className="card bg-pm-1 rounded-4 card-hover h-100 border-0">
        <div className="card-body py-12">
          <div className="ratio ratio-4x3 rounded-3 mb-12 overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              width={233}
              height={180}
              className="object-fit-cover"
            />
          </div>
          <h5 className={clsx("text-pm-4 fw-bold", "fs-16 fs-md-20", "mb-12")}>
            {article.title}
          </h5>
          <p className="mb-0">{article.summary}</p>
        </div>
        <div
          className={clsx("card-footer border-0 py-12", "d-flex flex-column")}
          style={{ backgroundColor: "transparent" }}
        >
          <div className={clsx("fs-14 fs-md-16 text-black-6 mb-12")}>
            <span>上架日期：</span>
            <span>{article.update}</span>
          </div>
          <Link
            href={"/"}
            className={clsx(
              "fw-bold btn btn-pm-4 rounded-pill",
              "ms-auto px-20 py-12",
            )}
          >
            立即閱讀
          </Link>
        </div>
      </div>
    </>
  );
}
