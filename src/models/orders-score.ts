import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersScore = {
  Desc: "desc",
  Asc: "asc",
} as const;
export type OrdersScore = (typeof OrdersScore)[keyof typeof OrdersScore] | (string & {});

export const ordersScoreSchema: EnumSchema<OrdersScore> = s.enumOf<OrdersScore>(OrdersScore);
