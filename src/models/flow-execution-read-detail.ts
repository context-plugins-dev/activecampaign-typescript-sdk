import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionContactFilterEditSchema,
  type FlowExecutionContactFilterEdit,
} from "./flow-execution-contact-filter-edit.js";
import {
  flowExecutionExecuteForEnumSchema,
  type FlowExecutionExecuteForEnum,
} from "./flow-execution-execute-for-enum.js";
import { flowExecutionStatusEnumSchema, type FlowExecutionStatusEnum } from "./flow-execution-status-enum.js";
import {
  flowSimpleReadInternalSchema,
  flowSimpleReadSchema,
  type FlowSimpleRead,
} from "./flow-simple-read.js";
import {
  flowVersionSimpleReadInternalSchema,
  flowVersionSimpleReadSchema,
  type FlowVersionSimpleRead,
} from "./flow-version-simple-read.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type FlowExecutionReadDetail = {
  /**
   * The status of the Flow Execution.
   *
   * * `PROCESSING` - Processing
   * * `READY` - Ready
   * * `AWAITING_CONFIRMATION` - Awaiting Confirmation
   * * `CONFIRMED` - Confirmed
   * * `STARTING` - Starting
   * * `RUNNING` - Running
   * * `COMPLETED` - Completed
   * * `CANCELED` - Canceled
   */
  status: FlowExecutionStatusEnum;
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
  statusReason: string | null;
  statusTriggeredBy: SimpleUser;
  statusLastChangeOn: Date | null;
  /** The User that created the Flow Execution. */
  createdBy: SimpleUser;
  /**
   * The filters to use to get the Contacts that the Flow Execution will run for. This field isn't
   * required if executing the flow for a Contact List
   */
  contactFilters?: FlowExecutionContactFilterEdit[];
  contactImport?: string | null;
  /** The Flow that the Flow Execution is running. */
  flow: FlowSimpleRead;
  /** The Flow Version that the Flow Execution is running. */
  flowVersion: FlowVersionSimpleRead;
  /** The last time that the Flow Execution was run. */
  lastRunOn: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionReadDetailProperties: s.Shape<FlowExecutionReadDetail> = {
  status: flowExecutionStatusEnumSchema,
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
  statusReason: s.nullable(s.string()),
  statusTriggeredBy: simpleUserInternalSchema,
  statusLastChangeOn: s.nullable(s.dateTime()),
  createdBy: simpleUserInternalSchema,
  contactFilters: s.optional(s.array(s.lazy(() => flowExecutionContactFilterEditSchema))),
  contactImport: s.optionalNullable(s.string()),
  flow: flowSimpleReadInternalSchema,
  flowVersion: flowVersionSimpleReadInternalSchema,
  lastRunOn: s.dateTime(),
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
    contactFilters: "contact_filters",
    contactImport: "contact_import",
    flowVersion: "flow_version",
    lastRunOn: "last_run_on",
  },
};

export const flowExecutionReadDetailInternalSchema: Schema<FlowExecutionReadDetail> =
  s.object<FlowExecutionReadDetail>(flowExecutionReadDetailProperties, { additionalProperties: s.json() });

export const flowExecutionReadDetailSchema: Schema<FlowExecutionReadDetail> = s.lazySchema(() =>
  s.object<FlowExecutionReadDetail>(
    {
      ...flowExecutionReadDetailProperties,
      numContacts: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      expired: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      running: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      completed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      canceled: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      failed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      statusTriggeredBy: simpleUserSchema,
      createdBy: simpleUserSchema,
      flow: flowSimpleReadSchema,
      flowVersion: flowVersionSimpleReadSchema,
    },
    { additionalProperties: s.json() },
  ),
);
