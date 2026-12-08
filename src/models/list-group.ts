import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGroup = {
  /** ID of the list */
  listid: number;
  /** ID of the group that list should be associated with */
  groupid: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupSchema: Schema<ListGroup> = s.object<ListGroup>(
  {
    listid: s.int(),
    groupid: s.int(),
  },
  { additionalProperties: s.json() },
);
