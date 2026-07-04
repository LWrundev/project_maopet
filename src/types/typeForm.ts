import { z } from "zod";

const phoneRegex = /^09\d{8}$/;
export const PAYMENT_OPTIONS = ["信用卡", "Line Pay", "ibon繳費"] as const;

export const CheckoutFormSchema = z.object({
  name: z.string().trim().min(2, "請輸入收件人姓名"),
  phone: z.string().regex(phoneRegex, "請輸入正確的手機號碼"),
  email: z.email("Email 格式錯誤"),
  address: z.string().trim().min(9, "請輸入完整的收件地址"),
  payment_method: z.enum(PAYMENT_OPTIONS, { error: "請選擇付款方式" }),
  note: z.string().max(50, "備註最多50字元").nullable(),
});

export type CheckoutFormSchema = z.infer<typeof CheckoutFormSchema>;
