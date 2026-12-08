import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `INBOX` - Inbox
 * * `AUTO_RESPONSE` - Auto Response
 * * `API` - Api
 * * `BROADCAST` - Broadcast
 * * `FLOW` - Flow
 * * `UNKNOWN` - Unknown
 */
export const ConversationSourceEnum = {
  Inbox: "INBOX",
  AutoResponse: "AUTO_RESPONSE",
  Api: "API",
  Broadcast: "BROADCAST",
  Flow: "FLOW",
  Unknown: "UNKNOWN",
} as const;
export type ConversationSourceEnum =
  | (typeof ConversationSourceEnum)[keyof typeof ConversationSourceEnum]
  | (string & {});

export const conversationSourceEnumSchema: EnumSchema<ConversationSourceEnum> =
  s.enumOf<ConversationSourceEnum>(ConversationSourceEnum);
