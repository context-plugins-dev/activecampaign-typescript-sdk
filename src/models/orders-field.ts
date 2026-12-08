import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersField = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type OrdersField = (typeof OrdersField)[keyof typeof OrdersField] | (string & {});

export const ordersFieldSchema: EnumSchema<OrdersField> = s.enumOf<OrdersField>(OrdersField);
