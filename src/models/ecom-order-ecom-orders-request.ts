import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderDiscountsEcomOrderSchema, type OrderDiscountsEcomOrder } from "./order-discounts-ecom-order.js";
import { orderProductsEcomOrderSchema, type OrderProductsEcomOrder } from "./order-products-ecom-order.js";

export type EcomOrderEcomOrdersRequest = {
  /**
   * The id of the order in the external service. ONLY REQUIRED IF EXTERNALCHECKOUTID NOT INCLUDED.
   */
  externalid?: string;
  /** The id of the cart in the external service. ONLY REQUIRED IF EXTERNALID IS NOT INCLUDED. */
  externalcheckoutid?: string;
  /** The email address of the customer who placed the order. */
  email?: string;
  orderProducts?: OrderProductsEcomOrder;
  /**
   * The total price of the order in cents, including tax and shipping charges. (i.e. $456.78 =>
   * 45678). Must be greater than or equal to zero.
   */
  totalPrice?: number;
  /** The total shipping amount in cents for the order */
  shippingAmount?: number;
  /** The total tax amount for the order in cents */
  taxAmount?: number;
  /** The total discount amount for the order in cents */
  discountAmount?: number;
  /** The currency of the order (3-digit ISO code, e.g., 'USD'). */
  currency?: string;
  /** The URL for the order in the external service. */
  orderUrl?: string;
  /** The date the order was updated. */
  externalUpdatedDate?: string;
  /** The date the cart was abandoned. REQUIRED ONLY IF INCLUDING EXTERNALCHECKOUTID. */
  abandonedDate?: string;
  /** The shipping method of the order. */
  shippingMethod?: string;
  /** The order number in your system. This can be different than the external ID. */
  orderNumber?: string;
  orderDiscounts?: OrderDiscountsEcomOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderEcomOrdersRequestSchema: Schema<EcomOrderEcomOrdersRequest> =
  s.object<EcomOrderEcomOrdersRequest>(
    {
      externalid: s.optional(s.string()),
      externalcheckoutid: s.optional(s.string()),
      email: s.optional(s.string()),
      orderProducts: s.optional(s.lazy(() => orderProductsEcomOrderSchema)),
      totalPrice: s.optional(s.int()),
      shippingAmount: s.optional(s.int()),
      taxAmount: s.optional(s.int()),
      discountAmount: s.optional(s.int()),
      currency: s.optional(s.string()),
      orderUrl: s.optional(s.string()),
      externalUpdatedDate: s.optional(s.string()),
      abandonedDate: s.optional(s.string()),
      shippingMethod: s.optional(s.string()),
      orderNumber: s.optional(s.string()),
      orderDiscounts: s.optional(s.lazy(() => orderDiscountsEcomOrderSchema)),
    },
    { additionalProperties: s.json() },
  );
