import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeSchema, type DataType } from "./data-type.js";
import { operatorAggFieldDoSchema, type OperatorAggFieldDo } from "./operator-agg-field-do.js";

/**
 * Required if the aggregate objects is using the "most_recent" operator. This AggFieldDO defines
 * the query logic that the most recent object must satisfy. When this field is present, the
 * ConditionDO.fields attribute is used to specify the requirements prior to selecting the most
 * recent record.
 */
export type AggFieldDo = {
  /**
   * Value the `name` field's value should be evaluated against. Sometimes optional based on
   * `operator`
   */
  value: string;
  dataType: DataType;
  /** Field whose value will be evaluated */
  name: string;
  operator: OperatorAggFieldDo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggFieldDoSchema: Schema<AggFieldDo> = s.object<AggFieldDo>(
  {
    value: s.string(),
    dataType: dataTypeSchema,
    name: s.string(),
    operator: operatorAggFieldDoSchema,
    _keysMap: {
      dataType: "data_type",
    },
  },
  { additionalProperties: s.json() },
);
