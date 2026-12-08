import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersSearch = {
  Weight: "weight",
  Asc: "asc",
  Desc: "desc",
} as const;
export type OrdersSearch = (typeof OrdersSearch)[keyof typeof OrdersSearch] | (string & {});

export const ordersSearchSchema: EnumSchema<OrdersSearch> = s.enumOf<OrdersSearch>(OrdersSearch);
