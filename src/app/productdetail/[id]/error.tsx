"use client";
import Link from "next/link";
export default function ProductDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.log("⭐", error.message);
  console.log("🦕", error.stack);
  console.log("🐟", error.digest);
  return (
    <>
      <main className="py-lg-36 py-24">
        <section className="container mb-40">
          <h1 className="text-center">找不到該商品資訊...</h1>
          <div className="d-flex align-items-center justify-content-center gap-16">
            <p className="m-0 text-center">請確認您輸入的網址連結，或是稍後</p>
            <button
              type="button"
              className="btn btn-outline-main"
              onClick={() => reset()}
            >
              重新整理頁面
            </button>
          </div>
        </section>
        <section className="bg-sd-3 rounded-3 container py-20">
          <p className="fs-24 text-pm-4 fw-bold text-center">或者，也可以</p>
          <div className="d-flex justify-content-center gap-40">
            <Link href={"/productlist"} className="btn btn-lg btn-main">
              看看其他商品
            </Link>
            <Link href={"/"} className="btn btn-lg btn-outline-main">
              回首頁
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
