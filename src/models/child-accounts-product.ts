import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { entitlementsSchema, type Entitlements } from "./unions/entitlements.js";

export type ChildAccountsProduct = {
  addon?: boolean | null;
  code: string;
  tier: string;
  name?: string | null;
  version?: number | null;
  entitlements: Entitlements;
};

export const childAccountsProductSchema: Schema<ChildAccountsProduct> = s.object<ChildAccountsProduct>({
  addon: s.optionalNullable(s.boolean()),
  code: s.string(),
  tier: s.string(),
  name: s.optionalNullable(s.string()),
  version: s.optionalNullable(s.int()),
  entitlements: entitlementsSchema,
});
