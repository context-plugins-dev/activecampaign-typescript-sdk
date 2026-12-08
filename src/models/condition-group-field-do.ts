import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConditionGroupFieldDo = {
  /**
   * Id of the Condition that belongs to this Condition Group. Conditions must not be in more than
   * one group
   */
  id?: string;
  /**
   * Required. Type of "condition" indicates that the "id" attribute is a condition id.
   *
   * @default "condition"
   */
  type?: "condition";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionGroupFieldDoSchema: Schema<ConditionGroupFieldDo> = s.object<ConditionGroupFieldDo>(
  {
    id: s.optional(s.string()),
    type: s.defaulted(s.literal("condition"), "condition"),
  },
  { additionalProperties: s.json() },
);
