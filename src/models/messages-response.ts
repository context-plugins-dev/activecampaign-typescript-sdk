import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageMessagesResponseSchema, type MessageMessagesResponse } from "./message-messages-response.js";

export type MessagesResponse = {
  message?: MessageMessagesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesResponseSchema: Schema<MessagesResponse> = s.object<MessagesResponse>(
  {
    message: s.optional(s.lazy(() => messageMessagesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
