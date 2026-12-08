import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `HUBSPOT` - Hubspot
 * * `API` - Api
 * * `FRONTEND` - Frontend
 */
export const FlowExecutionEditSourceEnum = {
  Hubspot: "HUBSPOT",
  Api: "API",
  Frontend: "FRONTEND",
} as const;
export type FlowExecutionEditSourceEnum =
  | (typeof FlowExecutionEditSourceEnum)[keyof typeof FlowExecutionEditSourceEnum]
  | (string & {});

export const flowExecutionEditSourceEnumSchema: EnumSchema<FlowExecutionEditSourceEnum> =
  s.enumOf<FlowExecutionEditSourceEnum>(FlowExecutionEditSourceEnum);
