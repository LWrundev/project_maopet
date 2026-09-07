import { orderRequest } from "@/lib/requests/orderRequest";

// -⭐- title設定
export const metadata = {
  title: "訂單列表－管理控制台",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function order() {
  const orderData = await orderRequest.getAll();

  // console.log(orderData);
}
