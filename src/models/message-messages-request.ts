import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessageMessagesRequest = {
  /** Name of sender */
  fromname?: string;
  /** Email of sender */
  fromemail?: string;
  /** Reply email for the recipient to reply to */
  reply2?: string;
  /** Subject of message */
  subject?: string;
  /** Preheader Text */
  preheaderText?: string;
  /** Name of the message */
  name?: string;
  /** Text content */
  text?: string;
  /** HTML Content */
  html?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMessagesRequestSchema: Schema<MessageMessagesRequest> = s.object<MessageMessagesRequest>(
  {
    fromname: s.optional(s.string()),
    fromemail: s.optional(s.string()),
    reply2: s.optional(s.string()),
    subject: s.optional(s.string()),
    preheaderText: s.optional(s.string()),
    name: s.optional(s.string()),
    text: s.optional(s.string()),
    html: s.optional(s.string()),
    _keysMap: {
      preheaderText: "preheader_text",
    },
  },
  { additionalProperties: s.json() },
);
