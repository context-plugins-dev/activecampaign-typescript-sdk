import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionExecuteForEnumSchema,
  type FlowExecutionExecuteForEnum,
} from "./flow-execution-execute-for-enum.js";
import { flowExecutionStatusEnumSchema, type FlowExecutionStatusEnum } from "./flow-execution-status-enum.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type FlowExecutionList = {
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
  status?: FlowExecutionStatusEnum;
  /**
   * * `FILTERS` - Filters
   * * `LIST` - List
   * * `ALL` - All
   */
  executeFor: FlowExecutionExecuteForEnum;
  id?: string;
  hasPriority?: boolean;
  flowExecutionVariables?: unknown;
  startOn?: Date | null;
  numContacts?: number;
  expired?: number;
  running?: number;
  completed?: number;
  canceled?: number;
  failed?: number;
  createdOn?: Date;
  avgCompletionTime?: string;
  statusReason?: string | null;
  statusTriggeredBy?: number | null;
  statusLastChangeOn?: Date | null;
  /** The User that created the Flow Execution. */
  createdBy: SimpleUser;
  flowVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionListProperties: s.Shape<FlowExecutionList> = {
  status: s.optional(s.lazy(() => flowExecutionStatusEnumSchema)),
  executeFor: flowExecutionExecuteForEnumSchema,
  id: s.optional(s.string()),
  hasPriority: s.optional(s.boolean()),
  flowExecutionVariables: s.optional(s.unknown()),
  startOn: s.optionalNullable(s.dateTime()),
  numContacts: s.optional(s.int()),
  expired: s.optional(s.int()),
  running: s.optional(s.int()),
  completed: s.optional(s.int()),
  canceled: s.optional(s.int()),
  failed: s.optional(s.int()),
  createdOn: s.optional(s.dateTime()),
  avgCompletionTime: s.optional(s.string()),
  statusReason: s.optionalNullable(s.string()),
  statusTriggeredBy: s.optionalNullable(s.int()),
  statusLastChangeOn: s.optionalNullable(s.dateTime()),
  createdBy: simpleUserInternalSchema,
  flowVersion: s.string(),
  _keysMap: {
    executeFor: "execute_for",
    hasPriority: "has_priority",
    flowExecutionVariables: "flow_execution_variables",
    startOn: "start_on",
    numContacts: "num_contacts",
    createdOn: "created_on",
    avgCompletionTime: "avg_completion_time",
    statusReason: "status_reason",
    statusTriggeredBy: "status_triggered_by",
    statusLastChangeOn: "status_last_change_on",
    createdBy: "created_by",
    flowVersion: "flow_version",
  },
};

export const flowExecutionListInternalSchema: Schema<FlowExecutionList> = s.object<FlowExecutionList>(
  flowExecutionListProperties,
  { additionalProperties: s.json() },
);

export const flowExecutionListSchema: Schema<FlowExecutionList> = s.lazySchema(() =>
  s.object<FlowExecutionList>(
    {
      ...flowExecutionListProperties,
      numContacts: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      expired: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      running: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      completed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      canceled: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      failed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      createdBy: simpleUserSchema,
    },
    { additionalProperties: s.json() },
  ),
);
