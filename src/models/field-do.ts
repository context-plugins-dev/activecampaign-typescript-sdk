import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { operatorFieldDoSchema, type OperatorFieldDo } from "./operator-field-do.js";

export type FieldDo = {
  /**
   * Value the `name` field's value should be evaluated against. Sometimes optional based on
   * `operator`
   */
  value: string;
  dataType: DataType;
  /** Field whose value will be evaluated */
  name: string;
  /** All possible operators for evaluating the field's value against the `value` field */
  operator: OperatorFieldDo;
  /**
   * (Optional. Default False) If `external` is present and True, then the value of this FieldDO's
   * "value" attribute is ignored and the externalId passed at-query time is used as the value of
   * this FieldDO's "value" attribute. This attribute is commonly used to ensure the same
   * pre-determined object satisfies multiple conditions
   */
  external?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldDoSchema: Schema<FieldDo> = s.object<FieldDo>(
  {
    value: s.string(),
    dataType: dataTypeSchema,
    name: s.string(),
    operator: operatorFieldDoSchema,
    external: s.optional(s.boolean()),
    _keysMap: {
      dataType: "data_type",
    },
  },
  { additionalProperties: s.json() },
);
