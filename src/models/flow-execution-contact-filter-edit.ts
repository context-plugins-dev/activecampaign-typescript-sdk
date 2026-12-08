import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonEnumSchema, type ComparisonEnum } from "./comparison-enum.js";

export type FlowExecutionContactFilterEdit = {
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
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionContactFilterEditSchema: Schema<FlowExecutionContactFilterEdit> =
  s.object<FlowExecutionContactFilterEdit>(
    {
      field: s.string(),
      comparison: comparisonEnumSchema,
      value: s.string(),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
