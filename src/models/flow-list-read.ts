import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowStatusEnumSchema, type FlowStatusEnum } from "./flow-status-enum.js";
import { simpleChannelInternalSchema, simpleChannelSchema, type SimpleChannel } from "./simple-channel.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";
import { triggerTypeEnumSchema, type TriggerTypeEnum } from "./trigger-type-enum.js";

export type FlowListRead = {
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
  numContacts?: number;
  expired?: number;
  running?: number;
  completed?: number;
  canceled?: number;
  failed?: number;
  needsUpdate?: boolean;
  avgCompletionTime?: string;
  currentVersion?: string | null;
  isTemplate?: boolean;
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
  testVersion?: string | null;
  upgradeVersion?: string | null;
  legacyVersion?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flowListReadProperties: s.Shape<FlowListRead> = {
  id: s.string(),
  name: s.string(),
  createdBy: simpleUserInternalSchema,
  createdOn: s.optional(s.dateTime()),
  isActive: s.optional(s.boolean()),
  status: s.optional(s.lazy(() => flowStatusEnumSchema)),
  isLegacy: s.optional(s.boolean()),
  channel: simpleChannelInternalSchema,
  numContacts: s.optional(s.int()),
  expired: s.optional(s.int()),
  running: s.optional(s.int()),
  completed: s.optional(s.int()),
  canceled: s.optional(s.int()),
  failed: s.optional(s.int()),
  needsUpdate: s.optional(s.boolean()),
  avgCompletionTime: s.optional(s.string()),
  currentVersion: s.optionalNullable(s.string()),
  isTemplate: s.optional(s.boolean()),
  triggerType: triggerTypeEnumSchema,
  triggerConfig: s.optional(s.unknown()),
  testVersion: s.optionalNullable(s.string()),
  upgradeVersion: s.optionalNullable(s.string()),
  legacyVersion: s.optionalNullable(s.string()),
  _keysMap: {
    createdBy: "created_by",
    createdOn: "created_on",
    isActive: "is_active",
    isLegacy: "is_legacy",
    numContacts: "num_contacts",
    needsUpdate: "needs_update",
    avgCompletionTime: "avg_completion_time",
    currentVersion: "current_version",
    isTemplate: "is_template",
    triggerType: "trigger_type",
    triggerConfig: "trigger_config",
    testVersion: "test_version",
    upgradeVersion: "upgrade_version",
    legacyVersion: "legacy_version",
  },
};

export const flowListReadInternalSchema: Schema<FlowListRead> = s.object<FlowListRead>(
  flowListReadProperties,
  { additionalProperties: s.json() },
);

export const flowListReadSchema: Schema<FlowListRead> = s.lazySchema(() =>
  s.object<FlowListRead>(
    {
      ...flowListReadProperties,
      name: s.string().check(s.maxLength(100)),
      createdBy: simpleUserSchema,
      channel: simpleChannelSchema,
      numContacts: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      expired: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      running: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      completed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      canceled: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
      failed: s.optional(s.int().check(s.gte(0), s.lte(2147483647))),
    },
    { additionalProperties: s.json() },
  ),
);
