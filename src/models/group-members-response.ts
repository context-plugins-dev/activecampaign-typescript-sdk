import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupMemberGroupMembersResponseSchema,
  type GroupMemberGroupMembersResponse,
} from "./group-member-group-members-response.js";

export type GroupMembersResponse = {
  groupMember?: GroupMemberGroupMembersResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersResponseSchema: Schema<GroupMembersResponse> = s.object<GroupMembersResponse>(
  {
    groupMember: s.optional(s.lazy(() => groupMemberGroupMembersResponseSchema)),
  },
  { additionalProperties: s.json() },
);
