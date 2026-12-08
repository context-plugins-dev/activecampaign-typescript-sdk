import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OperatorAggFieldDo = {
  U003D: "=",
  U003C: "<",
  U003E: ">",
  U003CU003D: "<=",
  U003EU003D: ">=",
  U0021U003D: "!=",
  Contains: "contains",
  DoesNotContain: "does not contain",
  Is: "is",
  IsNot: "is not",
  NotEmpty: "not empty",
  Empty: "empty",
  WildcardMatch: "wildcard match",
  AggregateOf: "aggregate of",
  Member: "",
} as const;
export type OperatorAggFieldDo = (typeof OperatorAggFieldDo)[keyof typeof OperatorAggFieldDo] | (string & {});

export const operatorAggFieldDoSchema: EnumSchema<OperatorAggFieldDo> =
  s.enumOf<OperatorAggFieldDo>(OperatorAggFieldDo);
