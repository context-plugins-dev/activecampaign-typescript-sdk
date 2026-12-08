import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrdersMatchPhrase = {
  Desc: "'DESC'",
  Asc: "'ASC'",
} as const;
export type OrdersMatchPhrase = (typeof OrdersMatchPhrase)[keyof typeof OrdersMatchPhrase] | (string & {});

export const ordersMatchPhraseSchema: EnumSchema<OrdersMatchPhrase> =
  s.enumOf<OrdersMatchPhrase>(OrdersMatchPhrase);
