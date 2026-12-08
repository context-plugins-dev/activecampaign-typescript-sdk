import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupGroupsRequestSchema, type GroupGroupsRequest } from "./group-groups-request.js";

export type GroupsRequestUpdateAGroup = {
  group?: GroupGroupsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsRequestUpdateAGroupSchema: Schema<GroupsRequestUpdateAGroup> =
  s.object<GroupsRequestUpdateAGroup>(
    {
      group: s.optional(s.lazy(() => groupGroupsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
