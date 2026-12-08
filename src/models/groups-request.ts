import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type GroupsRequest = {
  group?: Group;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsRequestSchema: Schema<GroupsRequest> = s.object<GroupsRequest>(
  {
    group: s.optional(s.lazy(() => groupSchema)),
  },
  { additionalProperties: s.json() },
);
