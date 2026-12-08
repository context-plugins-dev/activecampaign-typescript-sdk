import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversationSourceEnumSchema, type ConversationSourceEnum } from "./conversation-source-enum.js";
import { conversationStatusEnumSchema, type ConversationStatusEnum } from "./conversation-status-enum.js";
import {
  conversationTagInternalSchema,
  conversationTagSchema,
  type ConversationTag,
} from "./conversation-tag.js";
import { userSimpleInternalSchema, userSimpleSchema, type UserSimple } from "./user-simple.js";
import {
  whatsAppMessageSimpleInternalSchema,
  whatsAppMessageSimpleSchema,
  type WhatsAppMessageSimple,
} from "./whats-app-message-simple.js";

export type ConversationReadSimple = {
  /** The UUID of the Conversation. */
  id: string;
  contact: string;
  status: ConversationStatusEnum;
  /** The first Message of the Conversation. */
  firstMessage: WhatsAppMessageSimple;
  /** The Users assigned to the Conversation. */
  assigned: UserSimple[];
  /** The Tags assigned to the Conversation. */
  tags?: ConversationTag[];
  createdOn: Date;
  source: ConversationSourceEnum;
  /** The ID of the Team assigned to the Conversation. */
  assignedTeam?: number;
  channel?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationReadSimpleProperties: s.Shape<ConversationReadSimple> = {
  id: s.string(),
  contact: s.string(),
  status: conversationStatusEnumSchema,
  firstMessage: whatsAppMessageSimpleInternalSchema,
  assigned: s.array(s.lazy(() => userSimpleInternalSchema)),
  tags: s.optional(s.array(s.lazy(() => conversationTagInternalSchema))),
  createdOn: s.dateTime(),
  source: conversationSourceEnumSchema,
  assignedTeam: s.optional(s.int()),
  channel: s.optionalNullable(s.int()),
  _keysMap: {
    firstMessage: "first_message",
    createdOn: "created_on",
    assignedTeam: "assigned_team",
  },
};

export const conversationReadSimpleInternalSchema: Schema<ConversationReadSimple> =
  s.object<ConversationReadSimple>(conversationReadSimpleProperties, { additionalProperties: s.json() });

export const conversationReadSimpleSchema: Schema<ConversationReadSimple> = s.lazySchema(() =>
  s.object<ConversationReadSimple>(
    {
      ...conversationReadSimpleProperties,
      firstMessage: whatsAppMessageSimpleSchema,
      assigned: s.array(s.lazy(() => userSimpleSchema)),
      tags: s.optional(s.array(s.lazy(() => conversationTagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
