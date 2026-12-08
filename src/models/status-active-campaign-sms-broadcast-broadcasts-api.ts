import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the broadcast. pending_review starts kicks off the broadcast to be sent */
export const StatusActiveCampaignSmsBroadcastBroadcastsApi = {
  Draft: "draft",
  PendingReview: "pending_review",
} as const;
export type StatusActiveCampaignSmsBroadcastBroadcastsApi =
  | (typeof StatusActiveCampaignSmsBroadcastBroadcastsApi)[keyof typeof StatusActiveCampaignSmsBroadcastBroadcastsApi]
  | (string & {});

export const statusActiveCampaignSmsBroadcastBroadcastsApiSchema: EnumSchema<StatusActiveCampaignSmsBroadcastBroadcastsApi> =
  s.enumOf<StatusActiveCampaignSmsBroadcastBroadcastsApi>(StatusActiveCampaignSmsBroadcastBroadcastsApi);
