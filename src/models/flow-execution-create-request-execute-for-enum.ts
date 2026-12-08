import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `LIST` - LIST
 */
export const FlowExecutionCreateRequestExecuteForEnum = {
  List: "LIST",
} as const;
export type FlowExecutionCreateRequestExecuteForEnum =
  | (typeof FlowExecutionCreateRequestExecuteForEnum)[keyof typeof FlowExecutionCreateRequestExecuteForEnum]
  | (string & {});

export const flowExecutionCreateRequestExecuteForEnumSchema: EnumSchema<FlowExecutionCreateRequestExecuteForEnum> =
  s.enumOf<FlowExecutionCreateRequestExecuteForEnum>(FlowExecutionCreateRequestExecuteForEnum);
