import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  groupGroupsResponseUpdateAGroupSchema,
  type GroupGroupsResponseUpdateAGroup,
} from "./group-groups-response-update-agroup.js";

export type GroupsResponseUpdateAGroup = {
  group?: GroupGroupsResponseUpdateAGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsResponseUpdateAGroupSchema: Schema<GroupsResponseUpdateAGroup> =
  s.object<GroupsResponseUpdateAGroup>(
    {
      group: s.optional(s.lazy(() => groupGroupsResponseUpdateAGroupSchema)),
    },
    { additionalProperties: s.json() },
  );
