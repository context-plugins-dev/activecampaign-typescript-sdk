import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `INBOUND` - Inbound
 * * `INBOX` - Inbox
 * * `AUTO_RESPONSE` - Auto Response
 * * `API` - Api
 * * `BROADCAST` - Broadcast
 * * `FLOW` - Flow
 */
export const MessageSourceEnum = {
  Inbound: "INBOUND",
  Inbox: "INBOX",
  AutoResponse: "AUTO_RESPONSE",
  Api: "API",
  Broadcast: "BROADCAST",
  Flow: "FLOW",
} as const;
export type MessageSourceEnum = (typeof MessageSourceEnum)[keyof typeof MessageSourceEnum] | (string & {});

export const messageSourceEnumSchema: EnumSchema<MessageSourceEnum> =
  s.enumOf<MessageSourceEnum>(MessageSourceEnum);
