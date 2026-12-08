import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `exact` - Exact
 * * `!exact` - Different
 * * `gte` - Gte
 * * `gt` - Gt
 * * `lte` - Lte
 * * `lt` - Lt
 * * `isnull` - Is Null
 * * `!isnull` - Not Null
 * * `icontains` - Contains
 * * `!icontains` - Not Contains
 */
export const ComparisonEnum = {
  Exact: "exact",
  Exact2: "!exact",
  Gte: "gte",
  Gt: "gt",
  Lte: "lte",
  Lt: "lt",
  Isnull: "isnull",
  Isnull2: "!isnull",
  Icontains: "icontains",
  Icontains2: "!icontains",
} as const;
export type ComparisonEnum = (typeof ComparisonEnum)[keyof typeof ComparisonEnum] | (string & {});

export const comparisonEnumSchema: EnumSchema<ComparisonEnum> = s.enumOf<ComparisonEnum>(ComparisonEnum);
