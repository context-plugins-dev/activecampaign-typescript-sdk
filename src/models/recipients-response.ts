import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignSmsBroadcastRecipientsApiSchema,
  type MetaActiveCampaignSmsBroadcastRecipientsApi,
} from "./meta-active-campaign-sms-broadcast-recipients-api.js";
import { recipientSchema, type Recipient } from "./recipient.js";

export type RecipientsResponse = {
  recipients?: Recipient[];
  meta?: MetaActiveCampaignSmsBroadcastRecipientsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recipientsResponseSchema: Schema<RecipientsResponse> = s.object<RecipientsResponse>(
  {
    recipients: s.optional(s.array(s.lazy(() => recipientSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignSmsBroadcastRecipientsApiSchema)),
  },
  { additionalProperties: s.json() },
);
