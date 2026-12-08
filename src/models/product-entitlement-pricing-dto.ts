import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductEntitlementPricingDto = {
  recurring: boolean;
  subtotal: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productEntitlementPricingDtoSchema: Schema<ProductEntitlementPricingDto> =
  s.object<ProductEntitlementPricingDto>(
    {
      recurring: s.boolean(),
      subtotal: s.int(),
    },
    { additionalProperties: s.json() },
  );
