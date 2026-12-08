import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderDiscountsSchema, type OrderDiscounts } from "./order-discounts.js";
import { orderProductsSchema, type OrderProducts } from "./order-products.js";

export type EcomOrder = {
  /**
   * The id of the order in the external service. ONLY REQUIRED IF EXTERNALCHECKOUTID NOT INCLUDED.
   */
  externalid: string;
  /** The id of the cart in the external service. ONLY REQUIRED IF EXTERNALID IS NOT INCLUDED. */
  externalcheckoutid: string;
  /**
   * The order source code. 0 - historical, 1 - real-time. Only real-time orders (source = 1) will
   * show up on your Ecommerce Dashboard and trigger the “Makes a purchase” automation start,
   * abandoned cart actions, customer conversions, or revenue attributions.
   */
  source: number;
  /** The email address of the customer who placed the order. */
  email: string;
  orderProducts?: OrderProducts;
  /**
   * The total price of the order in cents, including tax and shipping charges. (i.e. $456.78 =>
   * 45678). Must be greater than or equal to zero.
   */
  totalPrice: number;
  /** The total shipping amount in cents for the order */
  shippingAmount?: number;
  /** The total tax amount for the order in cents */
  taxAmount?: number;
  /** The total discount amount for the order in cents */
  discountAmount?: number;
  /** The currency of the order (3-digit ISO code, e.g., 'USD'). */
  currency: string;
  /** The id of the connection from which this order originated. */
  connectionid: number;
  /** The id of the customer associated with this order. */
  customerid: number;
  /** The URL for the order in the external service. */
  orderUrl?: string;
  /** The date the order was placed. */
  externalCreatedDate: string;
  /** The date the order was updated. */
  externalUpdatedDate?: string;
  /** The date the cart was abandoned. REQUIRED ONLY IF INCLUDING EXTERNALCHECKOUTID. */
  abandonedDate: string;
  /** The shipping method of the order. */
  shippingMethod?: string;
  /** The order number. This can be different than the externalid. */
  orderNumber?: string;
  orderDiscounts?: OrderDiscounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderSchema: Schema<EcomOrder> = s.object<EcomOrder>(
  {
    externalid: s.string(),
    externalcheckoutid: s.string(),
    source: s.int(),
    email: s.string(),
    orderProducts: s.optional(s.lazy(() => orderProductsSchema)),
    totalPrice: s.int(),
    shippingAmount: s.optional(s.int()),
    taxAmount: s.optional(s.int()),
    discountAmount: s.optional(s.int()),
    currency: s.string(),
    connectionid: s.int(),
    customerid: s.int(),
    orderUrl: s.optional(s.string()),
    externalCreatedDate: s.dateOnly(),
    externalUpdatedDate: s.optional(s.string()),
    abandonedDate: s.string(),
    shippingMethod: s.optional(s.string()),
    orderNumber: s.optional(s.string()),
    orderDiscounts: s.optional(s.lazy(() => orderDiscountsSchema)),
  },
  { additionalProperties: s.json() },
);
