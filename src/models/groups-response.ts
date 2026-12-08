import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupGroupsResponseSchema, type GroupGroupsResponse } from "./group-groups-response.js";

export type GroupsResponse = {
  group?: GroupGroupsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsResponseSchema: Schema<GroupsResponse> = s.object<GroupsResponse>(
  {
    group: s.optional(s.lazy(() => groupGroupsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
