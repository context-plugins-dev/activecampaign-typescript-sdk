import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupMemberSchema, type GroupMember } from "./group-member.js";

export type GroupMembersRequest = {
  groupMember?: GroupMember;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersRequestSchema: Schema<GroupMembersRequest> = s.object<GroupMembersRequest>(
  {
    groupMember: s.optional(s.lazy(() => groupMemberSchema)),
  },
  { additionalProperties: s.json() },
);
