import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembersRequestUpdateCustomFieldFieldGroup = {
  /** Custom field ID */
  relId?: number;
  /** Order within the field group, use null to append */
  ordernum?: number;
  groupId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersRequestUpdateCustomFieldFieldGroupSchema: Schema<GroupMembersRequestUpdateCustomFieldFieldGroup> =
  s.object<GroupMembersRequestUpdateCustomFieldFieldGroup>(
    {
      relId: s.optional(s.int()),
      ordernum: s.optional(s.int()),
      groupId: s.optional(s.int()),
      _keysMap: {
        relId: "rel_id",
        groupId: "group_id",
      },
    },
    { additionalProperties: s.json() },
  );
