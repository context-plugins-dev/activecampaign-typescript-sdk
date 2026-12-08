import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listListsResponseSchema, type ListListsResponse } from "./list-lists-response.js";

export type ListsResponse = {
  list?: ListListsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsResponseSchema: Schema<ListsResponse> = s.object<ListsResponse>(
  {
    list: s.optional(s.lazy(() => listListsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
