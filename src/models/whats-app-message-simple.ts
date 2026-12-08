import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSourceEnumSchema, type MessageSourceEnum } from "./message-source-enum.js";
import { messageStatusEnumSchema, type MessageStatusEnum } from "./message-status-enum.js";
import { messageTypeEnumSchema, type MessageTypeEnum } from "./message-type-enum.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";

export type WhatsAppMessageSimple = {
  id: string;
  toNumber: string;
  fromNumber: string;
  body?: string | null;
  direction: string;
  timestamp: Date;
  contact: string;
  status: MessageStatusEnum;
  queuedOn: Date | null;
  acceptedOn: Date | null;
  sentOn: Date | null;
  deliveredOn: Date | null;
  readOn: Date | null;
  failedOn: Date | null;
  providerId: string | null;
  providerErrorCode: string | null;
  providerErrorMessage: string | null;
  sentBy: SimpleUser;
  isDeleted: boolean;
  content: unknown;
  whatsappTemplate: string | null;
  contentType: string | null;
  contentUrl?: string | null;
  /**
   * * `audio` - Audio
   * * `voice` - Voice
   * * `button` - Button
   * * `document` - Document
   * * `text` - Text
   * * `image` - Image
   * * `interactive` - Interactive
   * * `order` - Order
   * * `sticker` - Sticker
   * * `system` - System
   * * `unknown` - Unknown
   * * `video` - Video
   * * `unsupported` - Unsupported
   * * `location` - Location
   * * `contacts` - Contacts
   * * `template` - Template
   * * `reaction` - Reaction
   * * `ephemeral` - Ephemeral
   * * `request_welcome` - Request Welcome
   */
  msgType?: MessageTypeEnum;
  failedAttempts: number;
  source: MessageSourceEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whatsAppMessageSimpleProperties: s.Shape<WhatsAppMessageSimple> = {
  id: s.string(),
  toNumber: s.string(),
  fromNumber: s.string(),
  body: s.optionalNullable(s.string()),
  direction: s.string(),
  timestamp: s.dateTime(),
  contact: s.string(),
  status: messageStatusEnumSchema,
  queuedOn: s.nullable(s.dateTime()),
  acceptedOn: s.nullable(s.dateTime()),
  sentOn: s.nullable(s.dateTime()),
  deliveredOn: s.nullable(s.dateTime()),
  readOn: s.nullable(s.dateTime()),
  failedOn: s.nullable(s.dateTime()),
  providerId: s.nullable(s.string()),
  providerErrorCode: s.nullable(s.string()),
  providerErrorMessage: s.nullable(s.string()),
  sentBy: simpleUserInternalSchema,
  isDeleted: s.boolean(),
  content: s.unknown(),
  whatsappTemplate: s.nullable(s.string()),
  contentType: s.nullable(s.string()),
  contentUrl: s.optionalNullable(s.string()),
  msgType: s.optional(s.lazy(() => messageTypeEnumSchema)),
  failedAttempts: s.int(),
  source: messageSourceEnumSchema,
  _keysMap: {
    toNumber: "to_number",
    fromNumber: "from_number",
    queuedOn: "queued_on",
    acceptedOn: "accepted_on",
    sentOn: "sent_on",
    deliveredOn: "delivered_on",
    readOn: "read_on",
    failedOn: "failed_on",
    providerId: "provider_id",
    providerErrorCode: "provider_error_code",
    providerErrorMessage: "provider_error_message",
    sentBy: "sent_by",
    isDeleted: "is_deleted",
    whatsappTemplate: "whatsapp_template",
    contentType: "content_type",
    contentUrl: "content_url",
    msgType: "msg_type",
    failedAttempts: "failed_attempts",
  },
};

export const whatsAppMessageSimpleInternalSchema: Schema<WhatsAppMessageSimple> =
  s.object<WhatsAppMessageSimple>(whatsAppMessageSimpleProperties, { additionalProperties: s.json() });

export const whatsAppMessageSimpleSchema: Schema<WhatsAppMessageSimple> = s.lazySchema(() =>
  s.object<WhatsAppMessageSimple>(
    {
      ...whatsAppMessageSimpleProperties,
      sentBy: simpleUserSchema,
      contentUrl: s.optionalNullable(s.string().check(s.maxLength(2000), s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
