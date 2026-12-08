import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaActiveCampaignSmsBroadcastRecipientsApi = {
  total?: number;
  limit?: number;
  offset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignSmsBroadcastRecipientsApiSchema: Schema<MetaActiveCampaignSmsBroadcastRecipientsApi> =
  s.object<MetaActiveCampaignSmsBroadcastRecipientsApi>(
    {
      total: s.optional(s.int()),
      limit: s.optional(s.int()),
      offset: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
