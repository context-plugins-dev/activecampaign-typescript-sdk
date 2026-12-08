import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersId = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersId = (typeof OrdersId)[keyof typeof OrdersId] | (string & {});

export const ordersIdSchema: EnumSchema<OrdersId> = s.enumOf<OrdersId>(OrdersId);
