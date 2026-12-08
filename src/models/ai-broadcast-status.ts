import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceActiveCampaignSmsBroadcastAiApiSchema,
  type SourceActiveCampaignSmsBroadcastAiApi,
} from "./source-active-campaign-sms-broadcast-ai-api.js";
import { statusSchema, type Status } from "./status.js";

export type AiBroadcastStatus = {
  source?: SourceActiveCampaignSmsBroadcastAiApi;
  status?: Status;
  broadcastId?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiBroadcastStatusSchema: Schema<AiBroadcastStatus> = s.object<AiBroadcastStatus>(
  {
    source: s.optional(s.lazy(() => sourceActiveCampaignSmsBroadcastAiApiSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    broadcastId: s.optionalNullable(s.int()),
  },
  { additionalProperties: s.json() },
);
