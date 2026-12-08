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

export type FlowExecutionContactListSimple = {
  id: string;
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
  createdOn?: Date;
  statusReason: string | null;
  isTest?: boolean;
  flowVersion?: string | null;
  flow?: string | null;
  /** The name of the Flow that the Flow Execution Contact is for. */
  flowName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowExecutionContactListSimpleProperties: s.Shape<FlowExecutionContactListSimple> = {
  id: s.string(),
  contact: contactReadSimpleInternalSchema,
  status: s.optional(s.lazy(() => flowExecutionContactStatusEnumSchema)),
  createdOn: s.optional(s.dateTime()),
  statusReason: s.nullable(s.string()),
  isTest: s.optional(s.boolean()),
  flowVersion: s.optionalNullable(s.string()),
  flow: s.optionalNullable(s.string()),
  flowName: s.string(),
  _keysMap: {
    createdOn: "created_on",
    statusReason: "status_reason",
    isTest: "is_test",
    flowVersion: "flow_version",
    flowName: "flow_name",
  },
};

export const flowExecutionContactListSimpleInternalSchema: Schema<FlowExecutionContactListSimple> =
  s.object<FlowExecutionContactListSimple>(flowExecutionContactListSimpleProperties, {
    additionalProperties: s.json(),
  });

export const flowExecutionContactListSimpleSchema: Schema<FlowExecutionContactListSimple> = s.lazySchema(() =>
  s.object<FlowExecutionContactListSimple>(
    {
      ...flowExecutionContactListSimpleProperties,
      contact: contactReadSimpleSchema,
    },
    { additionalProperties: s.json() },
  ),
);
