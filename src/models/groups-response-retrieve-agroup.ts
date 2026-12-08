import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupWithPAdminSchema, type GroupWithPAdmin } from "./group-with-padmin.js";

export type GroupsResponseRetrieveAGroup = {
  group?: GroupWithPAdmin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsResponseRetrieveAGroupSchema: Schema<GroupsResponseRetrieveAGroup> =
  s.object<GroupsResponseRetrieveAGroup>(
    {
      group: s.optional(s.lazy(() => groupWithPAdminSchema)),
    },
    { additionalProperties: s.json() },
  );
