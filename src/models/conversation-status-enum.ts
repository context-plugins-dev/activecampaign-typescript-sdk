import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `CREATED` - Created
 * * `FLOW` - Flow
 * * `NEW` - New
 * * `IN_PROGRESS` - In Progress
 * * `RESOLVED` - Resolved
 * * `CLOSED` - Closed
 */
export const ConversationStatusEnum = {
  Created: "CREATED",
  Flow: "FLOW",
  New: "NEW",
  InProgress: "IN_PROGRESS",
  Resolved: "RESOLVED",
  Closed: "CLOSED",
} as const;
export type ConversationStatusEnum =
  | (typeof ConversationStatusEnum)[keyof typeof ConversationStatusEnum]
  | (string & {});

export const conversationStatusEnumSchema: EnumSchema<ConversationStatusEnum> =
  s.enumOf<ConversationStatusEnum>(ConversationStatusEnum);
