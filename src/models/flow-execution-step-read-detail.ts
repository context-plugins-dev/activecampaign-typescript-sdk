import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionStepReadDetailStatusEnumSchema,
  type FlowExecutionStepReadDetailStatusEnum,
} from "./flow-execution-step-read-detail-status-enum.js";
import {
  flowExecutionStepWhatsAppMessageInternalSchema,
  flowExecutionStepWhatsAppMessageSchema,
  type FlowExecutionStepWhatsAppMessage,
} from "./flow-execution-step-whats-app-message.js";
import { flowStepEditInternalSchema, flowStepEditSchema, type FlowStepEdit } from "./flow-step-edit.js";

export type FlowExecutionStepReadDetail = {
  id?: string;
  step: FlowStepEdit;
  statusReason?: string | null;
  hasError?: boolean;
  expireOn?: Date | null;
  /**
   * * `WAITING_TO_START` - Waiting To Start
   * * `NOT_EXECUTED` - Not Executed
   * * `RUNNING` - Running
   * * `COMPLETED` - Completed
   * * `CANCELED` - Canceled
   * * `FAILED` - Failed
   * * `EXPIRED` - Expired
   */
  status?: FlowExecutionStepReadDetailStatusEnum;
  validationFailedAttempts?: number;
  executionResult?: unknown;
  requestData?: unknown;
  messages: FlowExecutionStepWhatsAppMessage[];
  createdOn?: Date;
  statusTriggeredBy?: number | null;
  statusLastChangeOn?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionStepReadDetailProperties: s.Shape<FlowExecutionStepReadDetail> = {
  id: s.optional(s.string()),
  step: flowStepEditInternalSchema,
  statusReason: s.optionalNullable(s.string()),
  hasError: s.optional(s.boolean()),
  expireOn: s.optionalNullable(s.dateTime()),
  status: s.optional(s.lazy(() => flowExecutionStepReadDetailStatusEnumSchema)),
  validationFailedAttempts: s.optional(s.int()),
  executionResult: s.optional(s.unknown()),
  requestData: s.optional(s.unknown()),
  messages: s.array(s.lazy(() => flowExecutionStepWhatsAppMessageInternalSchema)),
  createdOn: s.optional(s.dateTime()),
  statusTriggeredBy: s.optionalNullable(s.int()),
  statusLastChangeOn: s.optionalNullable(s.dateTime()),
  _keysMap: {
    statusReason: "status_reason",
    hasError: "has_error",
    expireOn: "expire_on",
    validationFailedAttempts: "validation_failed_attempts",
    executionResult: "execution_result",
    requestData: "request_data",
    createdOn: "created_on",
    statusTriggeredBy: "status_triggered_by",
    statusLastChangeOn: "status_last_change_on",
  },
};

export const flowExecutionStepReadDetailInternalSchema: Schema<FlowExecutionStepReadDetail> =
  s.object<FlowExecutionStepReadDetail>(flowExecutionStepReadDetailProperties, {
    additionalProperties: s.json(),
  });

export const flowExecutionStepReadDetailSchema: Schema<FlowExecutionStepReadDetail> = s.lazySchema(() =>
  s.object<FlowExecutionStepReadDetail>(
    {
      ...flowExecutionStepReadDetailProperties,
      step: flowStepEditSchema,
      validationFailedAttempts: s.optional(s.int().check(s.gte(0), s.lte(32767))),
      messages: s.array(s.lazy(() => flowExecutionStepWhatsAppMessageSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
