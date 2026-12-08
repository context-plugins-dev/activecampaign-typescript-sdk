import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactMessageInternalSchema,
  contactMessageSchema,
  type ContactMessage,
} from "./contact-message.js";
import {
  locationMessageInternalSchema,
  locationMessageSchema,
  type LocationMessage,
} from "./location-message.js";
import { messageSourceEnumSchema, type MessageSourceEnum } from "./message-source-enum.js";
import { messageStatusEnumSchema, type MessageStatusEnum } from "./message-status-enum.js";
import { messageTypeEnumSchema, type MessageTypeEnum } from "./message-type-enum.js";
import { simpleUserInternalSchema, simpleUserSchema, type SimpleUser } from "./simple-user.js";
import {
  whatsAppTemplateSimpleReadInternalSchema,
  whatsAppTemplateSimpleReadSchema,
  type WhatsAppTemplateSimpleRead,
} from "./whats-app-template-simple-read.js";

export type WhatsAppMessageWithoutContext = {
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
  whatsappTemplate: WhatsAppTemplateSimpleRead;
  contentType: string | null;
  contentUrl: string | null;
  msgType: MessageTypeEnum;
  location: LocationMessage;
  failedAttempts: number;
  contacts: ContactMessage[];
  source: MessageSourceEnum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whatsAppMessageWithoutContextProperties: s.Shape<WhatsAppMessageWithoutContext> = {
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
  whatsappTemplate: whatsAppTemplateSimpleReadInternalSchema,
  contentType: s.nullable(s.string()),
  contentUrl: s.nullable(s.string()),
  msgType: messageTypeEnumSchema,
  location: locationMessageInternalSchema,
  failedAttempts: s.int(),
  contacts: s.array(s.lazy(() => contactMessageInternalSchema)),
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

export const whatsAppMessageWithoutContextInternalSchema: Schema<WhatsAppMessageWithoutContext> =
  s.object<WhatsAppMessageWithoutContext>(whatsAppMessageWithoutContextProperties, {
    additionalProperties: s.json(),
  });

export const whatsAppMessageWithoutContextSchema: Schema<WhatsAppMessageWithoutContext> = s.lazySchema(() =>
  s.object<WhatsAppMessageWithoutContext>(
    {
      ...whatsAppMessageWithoutContextProperties,
      sentBy: simpleUserSchema,
      whatsappTemplate: whatsAppTemplateSimpleReadSchema,
      contentUrl: s.nullable(s.string().check(s.url())),
      location: locationMessageSchema,
      contacts: s.array(s.lazy(() => contactMessageSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
