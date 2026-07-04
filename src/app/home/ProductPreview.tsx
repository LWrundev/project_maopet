"use client";
import ProductCard from "@/components/card/ProductCard";
import { Product, ProductFull } from "@/types/index";
export default function ProductPreview({
  productList,
}: {
  productList: ProductFull[];
}) {
  return (
    <>
      <div className="row flex-lg-wrap shadow-container mb-24 flex-nowrap overflow-auto">
        {Array.isArray(productList) &&
          productList?.map((product) => (
            <div className="col-lg-3 col-md-6 col-9" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
      </div>
    </>
  );
}
