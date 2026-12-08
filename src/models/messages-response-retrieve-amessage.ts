import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageMessagesResponseRetrieveAMessageSchema,
  type MessageMessagesResponseRetrieveAMessage,
} from "./message-messages-response-retrieve-amessage.js";

export type MessagesResponseRetrieveAMessage = {
  message?: MessageMessagesResponseRetrieveAMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesResponseRetrieveAMessageSchema: Schema<MessagesResponseRetrieveAMessage> =
  s.object<MessagesResponseRetrieveAMessage>(
    {
      message: s.optional(s.lazy(() => messageMessagesResponseRetrieveAMessageSchema)),
    },
    { additionalProperties: s.json() },
  );
