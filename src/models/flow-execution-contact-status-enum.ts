import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `READY` - Ready
 * * `RUNNING` - Running
 * * `COMPLETED` - Completed
 * * `CANCELED` - Canceled
 * * `EXPIRED` - Expired
 * * `FAILED` - Failed
 */
export const FlowExecutionContactStatusEnum = {
  Ready: "READY",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Canceled: "CANCELED",
  Expired: "EXPIRED",
  Failed: "FAILED",
} as const;
export type FlowExecutionContactStatusEnum =
  | (typeof FlowExecutionContactStatusEnum)[keyof typeof FlowExecutionContactStatusEnum]
  | (string & {});

export const flowExecutionContactStatusEnumSchema: EnumSchema<FlowExecutionContactStatusEnum> =
  s.enumOf<FlowExecutionContactStatusEnum>(FlowExecutionContactStatusEnum);
