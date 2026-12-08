import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listSchema, type List } from "./list.js";

export type ListsRequest = {
  list?: List;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsRequestSchema: Schema<ListsRequest> = s.object<ListsRequest>(
  {
    list: s.optional(s.lazy(() => listSchema)),
  },
  { additionalProperties: s.json() },
);
