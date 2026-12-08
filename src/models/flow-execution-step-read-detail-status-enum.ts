import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `WAITING_TO_START` - Waiting To Start
 * * `NOT_EXECUTED` - Not Executed
 * * `RUNNING` - Running
 * * `COMPLETED` - Completed
 * * `CANCELED` - Canceled
 * * `FAILED` - Failed
 * * `EXPIRED` - Expired
 */
export const FlowExecutionStepReadDetailStatusEnum = {
  WaitingToStart: "WAITING_TO_START",
  NotExecuted: "NOT_EXECUTED",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Canceled: "CANCELED",
  Failed: "FAILED",
  Expired: "EXPIRED",
} as const;
export type FlowExecutionStepReadDetailStatusEnum =
  | (typeof FlowExecutionStepReadDetailStatusEnum)[keyof typeof FlowExecutionStepReadDetailStatusEnum]
  | (string & {});

export const flowExecutionStepReadDetailStatusEnumSchema: EnumSchema<FlowExecutionStepReadDetailStatusEnum> =
  s.enumOf<FlowExecutionStepReadDetailStatusEnum>(FlowExecutionStepReadDetailStatusEnum);
