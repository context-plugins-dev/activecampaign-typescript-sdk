import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionContactFilterEditSchema,
  type FlowExecutionContactFilterEdit,
} from "./flow-execution-contact-filter-edit.js";
import {
  flowExecutionEditSourceEnumSchema,
  type FlowExecutionEditSourceEnum,
} from "./flow-execution-edit-source-enum.js";
import {
  flowExecutionExecuteForEnumSchema,
  type FlowExecutionExecuteForEnum,
} from "./flow-execution-execute-for-enum.js";
import {
  patchedContactEditInternalSchema,
  patchedContactEditSchema,
  type PatchedContactEdit,
} from "./patched-contact-edit.js";

export type FlowExecutionEdit = {
  /** The status of the Flow Execution. */
  status: string;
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
  statusTriggeredBy: number | null;
  statusLastChangeOn: Date | null;
  /** The filters to use to get the Contacts that the Flow Execution will run for. */
  contactFilters?: FlowExecutionContactFilterEdit[];
  /** The list of Contacts that the Flow Execution will run for. */
  contactList?: PatchedContactEdit[];
  /**
   * * `HUBSPOT` - Hubspot
   * * `API` - Api
   * * `FRONTEND` - Frontend
   */
  source?: FlowExecutionEditSourceEnum;
  isHidden?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionEditProperties: s.Shape<FlowExecutionEdit> = {
  status: s.string(),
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
  statusTriggeredBy: s.nullable(s.int()),
  statusLastChangeOn: s.nullable(s.dateTime()),
  contactFilters: s.optional(s.array(s.lazy(() => flowExecutionContactFilterEditSchema))),
  contactList: s.optional(s.array(s.lazy(() => patchedContactEditInternalSchema))),
  source: s.optional(s.lazy(() => flowExecutionEditSourceEnumSchema)),
  isHidden: s.optional(s.boolean()),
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
    contactFilters: "contact_filters",
    contactList: "contact_list",
    isHidden: "is_hidden",
  },
};

export const flowExecutionEditInternalSchema: Schema<FlowExecutionEdit> = s.object<FlowExecutionEdit>(
  flowExecutionEditProperties,
  { additionalProperties: s.json() },
);

export const flowExecutionEditSchema: Schema<FlowExecutionEdit> = s.lazySchema(() =>
  s.object<FlowExecutionEdit>(
    {
      ...flowExecutionEditProperties,
      numContacts: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      expired: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      running: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      completed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      canceled: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      failed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      contactList: s.optional(s.array(s.lazy(() => patchedContactEditSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
