import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupDefinitionSchema, type GroupDefinition } from "./group-definition.js";

export type GroupMembersResponseGetAllCustomFieldGroups = {
  groupDefinitions?: GroupDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembersResponseGetAllCustomFieldGroupsSchema: Schema<GroupMembersResponseGetAllCustomFieldGroups> =
  s.object<GroupMembersResponseGetAllCustomFieldGroups>(
    {
      groupDefinitions: s.optional(s.array(s.lazy(() => groupDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  );
