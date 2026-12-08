import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaActiveCampaignSmsBroadcastBroadcastsApi = {
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignSmsBroadcastBroadcastsApiSchema: Schema<MetaActiveCampaignSmsBroadcastBroadcastsApi> =
  s.object<MetaActiveCampaignSmsBroadcastBroadcastsApi>(
    {
      total: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
