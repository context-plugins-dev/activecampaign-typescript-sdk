import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `FILTERS` - Filters
 * * `LIST` - List
 * * `ALL` - All
 */
export const FlowExecutionExecuteForEnum = {
  Filters: "FILTERS",
  List: "LIST",
  All: "ALL",
} as const;
export type FlowExecutionExecuteForEnum =
  | (typeof FlowExecutionExecuteForEnum)[keyof typeof FlowExecutionExecuteForEnum]
  | (string & {});

export const flowExecutionExecuteForEnumSchema: EnumSchema<FlowExecutionExecuteForEnum> =
  s.enumOf<FlowExecutionExecuteForEnum>(FlowExecutionExecuteForEnum);
