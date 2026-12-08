import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductEntitlementLimitDto = {
  /** @default 0 */
  includedUnits?: number;
  /** @default 0 */
  purchasedUnits?: number;
  period?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productEntitlementLimitDtoSchema: Schema<ProductEntitlementLimitDto> =
  s.object<ProductEntitlementLimitDto>(
    {
      includedUnits: s.defaulted(s.int(), 0),
      purchasedUnits: s.defaulted(s.int(), 0),
      period: s.optionalNullable(s.string()),
      _keysMap: {
        includedUnits: "included_units",
        purchasedUnits: "purchased_units",
      },
    },
    { additionalProperties: s.json() },
  );
