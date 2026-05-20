"use client";
import clsx from "clsx";
import Link from "next/link";
import { Pagination } from "react-bootstrap";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { useSearchParams } from "next/navigation";
export default function ProductPagination({
  currentPage,
  totalPage,
}: {
  currentPage: number;
  totalPage: number;
}) {
  //- 抓出當前的網址參數
  const searchParams = useSearchParams();
  //- 將頁碼帶入，輸出成含{既有參數}的字串數
  const createPageUrl = (pageNumber: number | string) => {
    //-- 將當前參數代入，初始化網址參數
    //--- useSearchParams的資料是唯讀，因此要用 "new" 新建一個可修改的物件
    const params = new URLSearchParams(searchParams.toString());

    //-- 使用"set"，用新的page覆蓋舊的
    params.set("page", pageNumber.toString());

    return `?${params.toString()}`;
  };
  // - 控制" 上/ 下頁 "網址
  const prevPageUrl =
    currentPage > 1 ? createPageUrl(currentPage - 1) : undefined;
  const nextPageUrl =
    currentPage < totalPage ? createPageUrl(currentPage + 1) : undefined;
  return (
    <>
      <div className={clsx("d-flex justify-content-center align-items-center")}>
        <Pagination className="custom-page gap-lg-8 gap-4">
          <Pagination.Prev
            as={Link}
            disabled={currentPage <= 1}
            href={prevPageUrl}
            aria-label="Previous page"
          >
            <CaretLeftIcon className="fs-24 fs-lg-32" />
          </Pagination.Prev>
          {Array.from({ length: totalPage || 1 }, (_, i) => i + 1).map(
            (page) => (
              <Pagination.Item
                //-  {Paginationm預設用原生的a標籤，加這行讓元件有Link特性}
                as={Link}
                key={page}
                href={createPageUrl(page)}
                active={page === currentPage}
              >
                <span className="fs-lg-20 w-100">{page}</span>
              </Pagination.Item>
            ),
          )}
          <Pagination.Next
            as={Link}
            disabled={currentPage >= totalPage}
            href={nextPageUrl}
            aria-label="Next page"
          >
            <CaretRightIcon className="fs-24 fs-lg-32" />
          </Pagination.Next>
        </Pagination>
      </div>
    </>
  );
}
