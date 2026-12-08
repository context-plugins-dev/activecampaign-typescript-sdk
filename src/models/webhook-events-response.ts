import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignSmsBroadcastBroadcastsApiSchema,
  type MetaActiveCampaignSmsBroadcastBroadcastsApi,
} from "./meta-active-campaign-sms-broadcast-broadcasts-api.js";

export type WebhookEventsResponse = {
  webhookEvents?: string[];
  meta?: MetaActiveCampaignSmsBroadcastBroadcastsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventsResponseSchema: Schema<WebhookEventsResponse> = s.object<WebhookEventsResponse>(
  {
    webhookEvents: s.optional(s.array(s.string())),
    meta: s.optional(s.lazy(() => metaActiveCampaignSmsBroadcastBroadcastsApiSchema)),
  },
  { additionalProperties: s.json() },
);
