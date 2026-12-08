import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSchema, type Message } from "./message.js";

export type MessagesRequest = {
  message?: Message;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagesRequestSchema: Schema<MessagesRequest> = s.object<MessagesRequest>(
  {
    message: s.optional(s.lazy(() => messageSchema)),
  },
  { additionalProperties: s.json() },
);
