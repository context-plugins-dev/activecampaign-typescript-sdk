import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionGroupFieldDoSchema, type ConditionGroupFieldDo } from "./condition-group-field-do.js";
import { operatorSchema, type Operator } from "./operator.js";

export type ConditionGroupDo = {
  /** @default "id's should be numeric strings" */
  id?: string;
  /** The operator that applies to the conditions in this group */
  operator?: Operator;
  /**
   * A list of conditions in the group. All items in the "values" array must have the same "type"
   */
  values?: ConditionGroupFieldDo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionGroupDoSchema: Schema<ConditionGroupDo> = s.object<ConditionGroupDo>(
  {
    id: s.defaulted(s.string(), "id's should be numeric strings"),
    operator: s.optional(s.lazy(() => operatorSchema)),
    values: s.optional(s.array(s.lazy(() => conditionGroupFieldDoSchema))),
  },
  { additionalProperties: s.json() },
);
