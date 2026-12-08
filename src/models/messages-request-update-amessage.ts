import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageMessagesRequestSchema, type MessageMessagesRequest } from "./message-messages-request.js";

export type MessagesRequestUpdateAMessage = {
  message?: MessageMessagesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesRequestUpdateAMessageSchema: Schema<MessagesRequestUpdateAMessage> =
  s.object<MessagesRequestUpdateAMessage>(
    {
      message: s.optional(s.lazy(() => messageMessagesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
