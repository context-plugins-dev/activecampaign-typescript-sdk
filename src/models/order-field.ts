import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderField = {
  Name: "name",
  Phone: "phone",
  SentDate: "sentDate",
  Clicks: "clicks",
  Deliverability: "deliverability",
  OptOut: "optOut",
  Replies: "replies",
} as const;
export type OrderField = (typeof OrderField)[keyof typeof OrderField] | (string & {});

export const orderFieldSchema: EnumSchema<OrderField> = s.enumOf<OrderField>(OrderField);
