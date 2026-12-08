import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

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
export const MessageTypeEnum = {
  Audio: "audio",
  Voice: "voice",
  Button: "button",
  Document: "document",
  Text: "text",
  Image: "image",
  Interactive: "interactive",
  Order: "order",
  Sticker: "sticker",
  System: "system",
  Unknown: "unknown",
  Video: "video",
  Unsupported: "unsupported",
  Location: "location",
  Contacts: "contacts",
  Template: "template",
  Reaction: "reaction",
  Ephemeral: "ephemeral",
  RequestWelcome: "request_welcome",
} as const;
export type MessageTypeEnum = (typeof MessageTypeEnum)[keyof typeof MessageTypeEnum] | (string & {});

export const messageTypeEnumSchema: EnumSchema<MessageTypeEnum> = s.enumOf<MessageTypeEnum>(MessageTypeEnum);
