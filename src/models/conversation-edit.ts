import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conversationSourceEnumSchema, type ConversationSourceEnum } from "./conversation-source-enum.js";
import { conversationStatusEnumSchema, type ConversationStatusEnum } from "./conversation-status-enum.js";
import {
  conversationTagInternalSchema,
  conversationTagSchema,
  type ConversationTag,
} from "./conversation-tag.js";
import { userBasicEditSchema, type UserBasicEdit } from "./user-basic-edit.js";

export type ConversationEdit = {
  /** The UUID of the Conversation. */
  id: string;
  contact: string;
  /**
   * * `CREATED` - Created
   * * `FLOW` - Flow
   * * `NEW` - New
   * * `IN_PROGRESS` - In Progress
   * * `RESOLVED` - Resolved
   * * `CLOSED` - Closed
   */
  status?: ConversationStatusEnum;
  /** The Users assigned to the Conversation. */
  assigned: UserBasicEdit[];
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

const conversationEditProperties: s.Shape<ConversationEdit> = {
  id: s.string(),
  contact: s.string(),
  status: s.optional(s.lazy(() => conversationStatusEnumSchema)),
  assigned: s.array(s.lazy(() => userBasicEditSchema)),
  tags: s.optional(s.array(s.lazy(() => conversationTagInternalSchema))),
  createdOn: s.dateTime(),
  source: conversationSourceEnumSchema,
  assignedTeam: s.optional(s.int()),
  channel: s.optionalNullable(s.int()),
  _keysMap: {
    createdOn: "created_on",
    assignedTeam: "assigned_team",
  },
};

export const conversationEditInternalSchema: Schema<ConversationEdit> = s.object<ConversationEdit>(
  conversationEditProperties,
  { additionalProperties: s.json() },
);

export const conversationEditSchema: Schema<ConversationEdit> = s.lazySchema(() =>
  s.object<ConversationEdit>(
    {
      ...conversationEditProperties,
      tags: s.optional(s.array(s.lazy(() => conversationTagSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
