import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksEcomOrderSchema, type LinksEcomOrder } from "./links-ecom-order.js";

export type EcomOrderEcomOrdersResponse = {
  externalid?: string;
  source?: string;
  email?: string;
  currency?: string;
  connectionid?: string;
  customerid?: string;
  orderUrl?: string;
  shippingMethod?: string;
  /** @default 0 */
  totalPrice?: number;
  /** @default 0 */
  shippingAmount?: number;
  /** @default 0 */
  taxAmount?: number;
  /** @default 0 */
  discountAmount?: number;
  externalCreatedDate?: string;
  /** @default 0 */
  totalProducts?: number;
  createdDate?: string;
  updatedDate?: string;
  /** @default 0 */
  state?: number;
  connection?: string;
  orderProducts?: string[];
  orderDiscounts?: string[];
  customer?: string;
  orderDate?: string;
  tstamp?: string;
  links?: LinksEcomOrder;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderEcomOrdersResponseSchema: Schema<EcomOrderEcomOrdersResponse> =
  s.object<EcomOrderEcomOrdersResponse>(
    {
      externalid: s.optional(s.string()),
      source: s.optional(s.string()),
      email: s.optional(s.string()),
      currency: s.optional(s.string()),
      connectionid: s.optional(s.string()),
      customerid: s.optional(s.string()),
      orderUrl: s.optional(s.string()),
      shippingMethod: s.optional(s.string()),
      totalPrice: s.defaulted(s.int(), 0),
      shippingAmount: s.defaulted(s.int(), 0),
      taxAmount: s.defaulted(s.int(), 0),
      discountAmount: s.defaulted(s.int(), 0),
      externalCreatedDate: s.optional(s.string()),
      totalProducts: s.defaulted(s.int(), 0),
      createdDate: s.optional(s.string()),
      updatedDate: s.optional(s.string()),
      state: s.defaulted(s.int(), 0),
      connection: s.optional(s.string()),
      orderProducts: s.optional(s.array(s.string())),
      orderDiscounts: s.optional(s.array(s.string())),
      customer: s.optional(s.string()),
      orderDate: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksEcomOrderSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
