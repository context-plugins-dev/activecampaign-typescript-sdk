import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactReadSimpleInternalSchema,
  contactReadSimpleSchema,
  type ContactReadSimple,
} from "./contact-read-simple.js";
import {
  flowExecutionContactStatusEnumSchema,
  type FlowExecutionContactStatusEnum,
} from "./flow-execution-contact-status-enum.js";
import {
  flowExecutionStepReadDetailInternalSchema,
  flowExecutionStepReadDetailSchema,
  type FlowExecutionStepReadDetail,
} from "./flow-execution-step-read-detail.js";
import { flowListReadInternalSchema, flowListReadSchema, type FlowListRead } from "./flow-list-read.js";
import {
  flowVersionSimpleListReadInternalSchema,
  flowVersionSimpleListReadSchema,
  type FlowVersionSimpleListRead,
} from "./flow-version-simple-list-read.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type FlowExecutionContactReadDetail = {
  id?: string;
  /** The Contact that the Flow Execution Contact is for. */
  contact: ContactReadSimple;
  /**
   * * `READY` - Ready
   * * `RUNNING` - Running
   * * `COMPLETED` - Completed
   * * `CANCELED` - Canceled
   * * `EXPIRED` - Expired
   * * `FAILED` - Failed
   */
  status?: FlowExecutionContactStatusEnum;
  /** The Flow Execution Steps that the Flow Execution Contact has. */
  executionSteps: FlowExecutionStepReadDetail[];
  createdOn?: Date;
  flowExecution?: string | null;
  statusReason: string | null;
  /** Details for the Flow */
  flow: FlowListRead;
  /** Details for the Flow Version */
  flowVersion: FlowVersionSimpleListRead;
  statusTriggeredBy: SimpleUser;
  statusLastChangeOn: Date | null;
  inboxContactId: string;
  isTest?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionContactReadDetailProperties: s.Shape<FlowExecutionContactReadDetail> = {
  id: s.optional(s.string()),
  contact: contactReadSimpleInternalSchema,
  status: s.optional(s.lazy(() => flowExecutionContactStatusEnumSchema)),
  executionSteps: s.array(s.lazy(() => flowExecutionStepReadDetailInternalSchema)),
  createdOn: s.optional(s.dateTime()),
  flowExecution: s.optionalNullable(s.string()),
  statusReason: s.nullable(s.string()),
  flow: flowListReadInternalSchema,
  flowVersion: flowVersionSimpleListReadInternalSchema,
  statusTriggeredBy: simpleUserInternalSchema,
  statusLastChangeOn: s.nullable(s.dateTime()),
  inboxContactId: s.string(),
  isTest: s.optional(s.boolean()),
  _keysMap: {
    executionSteps: "execution_steps",
    createdOn: "created_on",
    flowExecution: "flow_execution",
    statusReason: "status_reason",
    flowVersion: "flow_version",
    statusTriggeredBy: "status_triggered_by",
    statusLastChangeOn: "status_last_change_on",
    inboxContactId: "inbox_contact_id",
    isTest: "is_test",
  },
};

export const flowExecutionContactReadDetailInternalSchema: Schema<FlowExecutionContactReadDetail> =
  s.object<FlowExecutionContactReadDetail>(flowExecutionContactReadDetailProperties, {
    additionalProperties: s.json(),
  });

export const flowExecutionContactReadDetailSchema: Schema<FlowExecutionContactReadDetail> = s.lazySchema(() =>
  s.object<FlowExecutionContactReadDetail>(
    {
      ...flowExecutionContactReadDetailProperties,
      contact: contactReadSimpleSchema,
      executionSteps: s.array(s.lazy(() => flowExecutionStepReadDetailSchema)),
      flow: flowListReadSchema,
      flowVersion: flowVersionSimpleListReadSchema,
      statusTriggeredBy: simpleUserSchema,
    },
    { additionalProperties: s.json() },
  ),
);
