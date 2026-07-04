"use client";
import clsx from "clsx";
import { Tab, Tabs } from "react-bootstrap";
import TabItemF from "./TabItemF";
import TabItemS from "./TabItemS";
import TabItemT from "./TabItemT";
import { ProductDetail } from "@/types";
export default function ProductTabbed({ product }: { product: ProductDetail }) {
  return (
    <>
      <div
        className={clsx("py-lg-24 px-lg-40 px-md-24 p-8", "bg-pm-1 rounded-5")}
      >
        <Tabs
          defaultActiveKey="directions"
          id="justify-tab-example"
          className="product-detail-tab"
          justify
        >
          <Tab
            eventKey="directions"
            title="產品說明"
            className="pt-lg-16 pt-24"
          >
            <TabItemF product={product} />
          </Tab>
          <Tab eventKey="attention" title="注意事項" className="pt-lg-16 pt-24">
            <TabItemS product={product} />
          </Tab>
          <Tab eventKey="spec" title="產品規格" className="pt-lg-16 pt-24">
            <TabItemT product={product} />
          </Tab>
        </Tabs>
      </div>
    </>
  );
}
