import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listGroupListGroupsResponseSchema,
  type ListGroupListGroupsResponse,
} from "./list-group-list-groups-response.js";

export type ListGroupsResponse = {
  listGroup?: ListGroupListGroupsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsResponseSchema: Schema<ListGroupsResponse> = s.object<ListGroupsResponse>(
  {
    listGroup: s.optional(s.lazy(() => listGroupListGroupsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
