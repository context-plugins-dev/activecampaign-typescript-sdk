import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonEnumSchema, type ComparisonEnum } from "./comparison-enum.js";

export type StepConditionalCondition = {
  field: string;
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
  comparison: ComparisonEnum;
  value: string;
  id: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const stepConditionalConditionProperties: s.Shape<StepConditionalCondition> = {
  field: s.string(),
  comparison: comparisonEnumSchema,
  value: s.string(),
  id: s.int(),
};

export const stepConditionalConditionInternalSchema: Schema<StepConditionalCondition> =
  s.object<StepConditionalCondition>(stepConditionalConditionProperties, { additionalProperties: s.json() });

export const stepConditionalConditionSchema: Schema<StepConditionalCondition> = s.lazySchema(() =>
  s.object<StepConditionalCondition>(
    {
      ...stepConditionalConditionProperties,
      field: s.string().check(s.maxLength(255)),
      value: s.string().check(s.maxLength(255)),
    },
    { additionalProperties: s.json() },
  ),
);
