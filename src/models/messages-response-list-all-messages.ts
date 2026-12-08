import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageMessagesResponseListAllMessagesSchema,
  type MessageMessagesResponseListAllMessages,
} from "./message-messages-response-list-all-messages.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type MessagesResponseListAllMessages = {
  messages?: MessageMessagesResponseListAllMessages[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesResponseListAllMessagesSchema: Schema<MessagesResponseListAllMessages> =
  s.object<MessagesResponseListAllMessages>(
    {
      messages: s.optional(s.array(s.lazy(() => messageMessagesResponseListAllMessagesSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
