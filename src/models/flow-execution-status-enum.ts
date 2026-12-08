import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `PROCESSING` - Processing
 * * `READY` - Ready
 * * `AWAITING_CONFIRMATION` - Awaiting Confirmation
 * * `CONFIRMED` - Confirmed
 * * `STARTING` - Starting
 * * `RUNNING` - Running
 * * `COMPLETED` - Completed
 * * `CANCELED` - Canceled
 */
export const FlowExecutionStatusEnum = {
  Processing: "PROCESSING",
  Ready: "READY",
  AwaitingConfirmation: "AWAITING_CONFIRMATION",
  Confirmed: "CONFIRMED",
  Starting: "STARTING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Canceled: "CANCELED",
} as const;
export type FlowExecutionStatusEnum =
  | (typeof FlowExecutionStatusEnum)[keyof typeof FlowExecutionStatusEnum]
  | (string & {});

export const flowExecutionStatusEnumSchema: EnumSchema<FlowExecutionStatusEnum> =
  s.enumOf<FlowExecutionStatusEnum>(FlowExecutionStatusEnum);
