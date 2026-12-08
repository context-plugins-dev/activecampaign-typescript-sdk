import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** All possible operators for evaluating the field's value against the `value` field */
export const OperatorFieldDo = {
  U003D: "=",
  U003C: "<",
  U003E: ">",
  U003CU003D: "<=",
  U003EU003D: ">=",
  U0021U003D: "!=",
  StartsWith: "starts with",
  DoesNotStartWith: "does not start with",
  Contains: "contains",
  DoesNotContain: "does not contain",
  Is: "is",
  IsNot: "is not",
  IsInAny: "is in any",
  MissingAtLeastOne: "missing at least one",
  Empty: "empty",
  NotEmpty: "not empty",
  Empty2: "empty|=",
  Empty3: "empty|<",
  Empty4: "empty|<=",
  WildcardMatch: "wildcard match",
  Any: "any",
  NotPrevious: "not_previous",
  Between: "between",
  NotBetween: "not between",
  All: "all",
  None: "none",
  Member: "",
} as const;
export type OperatorFieldDo = (typeof OperatorFieldDo)[keyof typeof OperatorFieldDo] | (string & {});

export const operatorFieldDoSchema: EnumSchema<OperatorFieldDo> = s.enumOf<OperatorFieldDo>(OperatorFieldDo);
