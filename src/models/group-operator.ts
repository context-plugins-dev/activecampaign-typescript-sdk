import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GroupOperator = {
  And: "and",
  Or: "or",
} as const;
export type GroupOperator = (typeof GroupOperator)[keyof typeof GroupOperator] | (string & {});

export const groupOperatorSchema: EnumSchema<GroupOperator> = s.enumOf<GroupOperator>(GroupOperator);
