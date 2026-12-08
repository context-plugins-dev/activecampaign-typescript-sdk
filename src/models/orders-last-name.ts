import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersLastName = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersLastName = (typeof OrdersLastName)[keyof typeof OrdersLastName] | (string & {});

export const ordersLastNameSchema: EnumSchema<OrdersLastName> = s.enumOf<OrdersLastName>(OrdersLastName);
