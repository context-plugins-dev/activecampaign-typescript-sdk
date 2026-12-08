import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersCdate = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersCdate = (typeof OrdersCdate)[keyof typeof OrdersCdate] | (string & {});

export const ordersCdateSchema: EnumSchema<OrdersCdate> = s.enumOf<OrdersCdate>(OrdersCdate);
