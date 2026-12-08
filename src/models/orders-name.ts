import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersName = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersName = (typeof OrdersName)[keyof typeof OrdersName] | (string & {});

export const ordersNameSchema: EnumSchema<OrdersName> = s.enumOf<OrdersName>(OrdersName);
