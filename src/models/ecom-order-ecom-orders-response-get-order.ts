import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksEcomOrderSchema, type LinksEcomOrder } from "./links-ecom-order.js";

export type EcomOrderEcomOrdersResponseGetOrder = {
  customerid?: string;
  connectionid?: string;
  state?: string;
  source?: string;
  externalid?: string;
  externalcheckoutid?: unknown;
  orderNumber?: string;
  email?: string;
  totalPrice?: string;
  discountAmount?: string;
  shippingAmount?: string;
  taxAmount?: string;
  totalProducts?: string;
  currency?: string;
  shippingMethod?: string;
  orderUrl?: string;
  externalCreatedDate?: string;
  externalUpdatedDate?: string;
  abandonedDate?: unknown;
  createdDate?: string;
  updatedDate?: string;
  orderDate?: string;
  tstamp?: string;
  links?: LinksEcomOrder;
  id?: string;
  connection?: string;
  customer?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderEcomOrdersResponseGetOrderSchema: Schema<EcomOrderEcomOrdersResponseGetOrder> =
  s.object<EcomOrderEcomOrdersResponseGetOrder>(
    {
      customerid: s.optional(s.string()),
      connectionid: s.optional(s.string()),
      state: s.optional(s.string()),
      source: s.optional(s.string()),
      externalid: s.optional(s.string()),
      externalcheckoutid: s.optional(s.unknown()),
      orderNumber: s.optional(s.string()),
      email: s.optional(s.string()),
      totalPrice: s.optional(s.string()),
      discountAmount: s.optional(s.string()),
      shippingAmount: s.optional(s.string()),
      taxAmount: s.optional(s.string()),
      totalProducts: s.optional(s.string()),
      currency: s.optional(s.string()),
      shippingMethod: s.optional(s.string()),
      orderUrl: s.optional(s.string()),
      externalCreatedDate: s.optional(s.string()),
      externalUpdatedDate: s.optional(s.string()),
      abandonedDate: s.optional(s.unknown()),
      createdDate: s.optional(s.string()),
      updatedDate: s.optional(s.string()),
      orderDate: s.optional(s.string()),
      tstamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksEcomOrderSchema)),
      id: s.optional(s.string()),
      connection: s.optional(s.string()),
      customer: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
