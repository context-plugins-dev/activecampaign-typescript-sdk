import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  productEntitlementLimitDtoSchema,
  type ProductEntitlementLimitDto,
} from "./product-entitlement-limit-dto.js";
import {
  productEntitlementPricingDtoSchema,
  type ProductEntitlementPricingDto,
} from "./product-entitlement-pricing-dto.js";

export type ProductEntitlementDto = {
  code?: string | null;
  limit?: ProductEntitlementLimitDto | null;
  pricing?: ProductEntitlementPricingDto | null;
};

export const productEntitlementDtoSchema: Schema<ProductEntitlementDto> = s.object<ProductEntitlementDto>({
  code: s.optionalNullable(s.string()),
  limit: s.optionalNullable(s.lazy(() => productEntitlementLimitDtoSchema)),
  pricing: s.optionalNullable(s.lazy(() => productEntitlementPricingDtoSchema)),
});
