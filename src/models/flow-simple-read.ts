import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowStatusEnumSchema, type FlowStatusEnum } from "./flow-status-enum.js";
import { simpleChannelInternalSchema, simpleChannelSchema, type SimpleChannel } from "./simple-channel.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";
import { triggerTypeEnumSchema, type TriggerTypeEnum } from "./trigger-type-enum.js";

export type FlowSimpleRead = {
  id: string;
  name: string;
  createdBy: SimpleUser;
  createdOn?: Date;
  isActive?: boolean;
  /**
   * * `DRAFT` - Draft
   * * `PUBLISHED` - Published
   */
  status?: FlowStatusEnum;
  isLegacy?: boolean;
  channel: SimpleChannel;
  flowExecutionVariables?: string[] | null;
  /**
   * * `INBOUND_ANY_MESSAGE` - Inbound Any Message
   * * `INBOUND_SPECIFIC_MESSAGE` - Inbound Specific Message
   * * `OUTBOUND_CAMPAIGN_API` - Outbound Campaign Api
   * * `OUTBOUND_CAMPAIGN_CSV` - Outbound Campaign Csv
   * * `OUTBOUND_CAMPAIGN_SEGMENT` - Outbound Campaign Segment
   * * `OUTBOUND_ANY` - Outbound Any
   * * `META_C2WA` - Meta C2Wa
   * * `INTEGRATIONS_HUBSPOT` - Integrations Hubspot
   * * `INTEGRATIONS_ZAPIER` - Integrations Zapier
   * * `FROM_FLOW` - From Flow
   * * `CSAT` - Csat
   * * `OTHER` - Other
   */
  triggerType: TriggerTypeEnum;
  triggerConfig?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowSimpleReadProperties: s.Shape<FlowSimpleRead> = {
  id: s.string(),
  name: s.string(),
  createdBy: simpleUserInternalSchema,
  createdOn: s.optional(s.dateTime()),
  isActive: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => flowStatusEnumSchema)),
  isLegacy: s.optional(s.boolean()),
  channel: simpleChannelInternalSchema,
  flowExecutionVariables: s.optionalNullable(s.array(s.string())),
  triggerType: triggerTypeEnumSchema,
  triggerConfig: s.optional(s.unknown()),
  _keysMap: {
    createdBy: "created_by",
    createdOn: "created_on",
    isActive: "is_active",
    isLegacy: "is_legacy",
    flowExecutionVariables: "flow_execution_variables",
    triggerType: "trigger_type",
    triggerConfig: "trigger_config",
  },
};

export const flowSimpleReadInternalSchema: Schema<FlowSimpleRead> = s.object<FlowSimpleRead>(
  flowSimpleReadProperties,
  { additionalProperties: s.json() },
);

export const flowSimpleReadSchema: Schema<FlowSimpleRead> = s.lazySchema(() =>
  s.object<FlowSimpleRead>(
    {
      ...flowSimpleReadProperties,
      name: s.string().check(s.maxLength(100)),
      createdBy: simpleUserSchema,
      channel: simpleChannelSchema,
      flowExecutionVariables: s.optionalNullable(s.array(s.string().check(s.maxLength(255)))),
    },
    { additionalProperties: s.json() },
  ),
);
