import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { productEntitlementDtoSchema, type ProductEntitlementDto } from "../product-entitlement-dto.js";

export type Entitlements = ProductEntitlementDto[] | Record<string, ProductEntitlementDto>;

export const entitlementsSchema: Schema<Entitlements> = s.of<Entitlements>(
  s.union([
    s.array(s.lazy(() => productEntitlementDtoSchema)),
    s.record(
      s.string(),
      s.lazy(() => productEntitlementDtoSchema),
    ),
  ]),
);
