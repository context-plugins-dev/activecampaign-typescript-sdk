import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { broadcastListSchema, type BroadcastList } from "./broadcast-list.js";
import {
  metaActiveCampaignSmsBroadcastBroadcastsApiSchema,
  type MetaActiveCampaignSmsBroadcastBroadcastsApi,
} from "./meta-active-campaign-sms-broadcast-broadcasts-api.js";

export type BroadcastListsResponse = {
  lists?: BroadcastList[];
  meta?: MetaActiveCampaignSmsBroadcastBroadcastsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const broadcastListsResponseSchema: Schema<BroadcastListsResponse> = s.object<BroadcastListsResponse>(
  {
    lists: s.optional(s.array(s.lazy(() => broadcastListSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignSmsBroadcastBroadcastsApiSchema)),
  },
  { additionalProperties: s.json() },
);
