import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupMemberGroupMembersResponseGetCustomFieldToFieldGroupSchema,
  type GroupMemberGroupMembersResponseGetCustomFieldToFieldGroup,
} from "./group-member-group-members-response-get-custom-field-to-field-group.js";

export type GroupMembersResponseGetCustomFieldToFieldGroup = {
  groupMember?: GroupMemberGroupMembersResponseGetCustomFieldToFieldGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersResponseGetCustomFieldToFieldGroupSchema: Schema<GroupMembersResponseGetCustomFieldToFieldGroup> =
  s.object<GroupMembersResponseGetCustomFieldToFieldGroup>(
    {
      groupMember: s.optional(s.lazy(() => groupMemberGroupMembersResponseGetCustomFieldToFieldGroupSchema)),
    },
    { additionalProperties: s.json() },
  );
