import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersLists = {
  Desc: "'DESC'",
  Asc: "'ASC'",
} as const;
export type OrdersLists = (typeof OrdersLists)[keyof typeof OrdersLists] | (string & {});

export const ordersListsSchema: EnumSchema<OrdersLists> = s.enumOf<OrdersLists>(OrdersLists);
