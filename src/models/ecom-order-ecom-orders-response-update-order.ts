import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksEcomOrderSchema, type LinksEcomOrder } from "./links-ecom-order.js";

export type EcomOrderEcomOrdersResponseUpdateOrder = {
  customerid?: string;
  connectionid?: string;
  state?: string;
  source?: string;
  externalid?: string;
  orderNumber?: string;
  email?: string;
  /** @default 0 */
  totalPrice?: number;
  /** @default 0 */
  discountAmount?: number;
  /** @default 0 */
  shippingAmount?: number;
  /** @default 0 */
  taxAmount?: number;
  /** @default 0 */
  totalProducts?: number;
  currency?: string;
  shippingMethod?: string;
  orderUrl?: string;
  externalCreatedDate?: string;
  externalUpdatedDate?: string;
  createdDate?: string;
  updatedDate?: string;
  orderProducts?: string[];
  orderDiscounts?: string[];
  customer?: string;
  orderDate?: string;
  tstamp?: string;
  links?: LinksEcomOrder;
  id?: string;
  connection?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderEcomOrdersResponseUpdateOrderSchema: Schema<EcomOrderEcomOrdersResponseUpdateOrder> =
  s.object<EcomOrderEcomOrdersResponseUpdateOrder>(
    {
      customerid: s.optional(s.string()),
      connectionid: s.optional(s.string()),
      state: s.optional(s.string()),
      source: s.optional(s.string()),
      externalid: s.optional(s.string()),
      orderNumber: s.optional(s.string()),
      email: s.optional(s.string()),
      totalPrice: s.defaulted(s.int(), 0),
      discountAmount: s.defaulted(s.int(), 0),
      shippingAmount: s.defaulted(s.int(), 0),
      taxAmount: s.defaulted(s.int(), 0),
      totalProducts: s.defaulted(s.int(), 0),
      currency: s.optional(s.string()),
      shippingMethod: s.optional(s.string()),
      orderUrl: s.optional(s.string()),
      externalCreatedDate: s.optional(s.string()),
      externalUpdatedDate: s.optional(s.string()),
      createdDate: s.optional(s.string()),
      updatedDate: s.optional(s.string()),
      orderProducts: s.optional(s.array(s.string())),
      orderDiscounts: s.optional(s.array(s.string())),
      customer: s.optional(s.string()),
      orderDate: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksEcomOrderSchema)),
      id: s.optional(s.string()),
      connection: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
