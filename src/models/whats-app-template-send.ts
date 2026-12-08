import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WhatsAppTemplateSend = {
  /**
   * An array of variables to be used in the WhatsApp Template. Variables are taken in order HEADER,
   * BODY and BUTTONs. (e.g. position 0 corresponds to the HEADER (if it exists) or variable {{1}},
   * position 1 to variable {{2}} and so on.
   */
  variables?: string[];
  /** The phone number to send the WhatsApp Template to. */
  phone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whatsAppTemplateSendProperties: s.Shape<WhatsAppTemplateSend> = {
  variables: s.optional(s.array(s.string())),
  phone: s.string(),
};

export const whatsAppTemplateSendInternalSchema: Schema<WhatsAppTemplateSend> =
  s.object<WhatsAppTemplateSend>(whatsAppTemplateSendProperties, { additionalProperties: s.json() });

export const whatsAppTemplateSendSchema: Schema<WhatsAppTemplateSend> = s.lazySchema(() =>
  s.object<WhatsAppTemplateSend>(
    {
      ...whatsAppTemplateSendProperties,
      phone: s.string().check(s.maxLength(20)),
    },
    { additionalProperties: s.json() },
  ),
);
