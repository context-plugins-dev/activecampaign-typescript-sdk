import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listGroupSchema, type ListGroup } from "./list-group.js";

export type ListGroupsRequest = {
  listGroup?: ListGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsRequestSchema: Schema<ListGroupsRequest> = s.object<ListGroupsRequest>(
  {
    listGroup: s.optional(s.lazy(() => listGroupSchema)),
  },
  { additionalProperties: s.json() },
);
