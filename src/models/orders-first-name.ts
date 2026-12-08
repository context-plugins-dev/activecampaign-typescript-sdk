import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersFirstName = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersFirstName = (typeof OrdersFirstName)[keyof typeof OrdersFirstName] | (string & {});

export const ordersFirstNameSchema: EnumSchema<OrdersFirstName> = s.enumOf<OrdersFirstName>(OrdersFirstName);
