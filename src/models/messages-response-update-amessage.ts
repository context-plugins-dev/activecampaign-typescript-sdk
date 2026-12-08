import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageMessagesResponseUpdateAMessageSchema,
  type MessageMessagesResponseUpdateAMessage,
} from "./message-messages-response-update-amessage.js";

export type MessagesResponseUpdateAMessage = {
  message?: MessageMessagesResponseUpdateAMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesResponseUpdateAMessageSchema: Schema<MessagesResponseUpdateAMessage> =
  s.object<MessagesResponseUpdateAMessage>(
    {
      message: s.optional(s.lazy(() => messageMessagesResponseUpdateAMessageSchema)),
    },
    { additionalProperties: s.json() },
  );
