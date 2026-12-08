import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhatsAppTemplateSendPublicResponse = {
  /** Message Id */
  id: string;
  /** Message Conversation Id */
  conversation: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const whatsAppTemplateSendPublicResponseSchema: Schema<WhatsAppTemplateSendPublicResponse> =
  s.object<WhatsAppTemplateSendPublicResponse>(
    {
      id: s.string(),
      conversation: s.string(),
    },
    { additionalProperties: s.json() },
  );
