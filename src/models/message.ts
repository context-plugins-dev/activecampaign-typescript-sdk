import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Message = {
  /** Name of sender */
  fromname: string;
  /** Email of sender */
  email: string;
  /** Reply email for the recipient to reply to */
  reply2: string;
  /** Subject of message */
  subject?: string;
  /** Preheader Text */
  preheaderText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageSchema: Schema<Message> = s.object<Message>(
  {
    fromname: s.string(),
    email: s.string(),
    reply2: s.string(),
    subject: s.optional(s.string()),
    preheaderText: s.optional(s.string()),
    _keysMap: {
      preheaderText: "preheader_text",
    },
  },
  { additionalProperties: s.json() },
);
