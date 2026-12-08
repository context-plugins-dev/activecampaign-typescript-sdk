import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksEcomOrderProduct = {
  ecomOrder?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksEcomOrderProductSchema: Schema<LinksEcomOrderProduct> = s.object<LinksEcomOrderProduct>(
  {
    ecomOrder: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
