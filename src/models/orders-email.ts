import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersEmail = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersEmail = (typeof OrdersEmail)[keyof typeof OrdersEmail] | (string & {});

export const ordersEmailSchema: EnumSchema<OrdersEmail> = s.enumOf<OrdersEmail>(OrdersEmail);
