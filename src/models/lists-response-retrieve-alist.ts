import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listWithUseridSchema, type ListWithUserid } from "./list-with-userid.js";

export type ListsResponseRetrieveAList = {
  list?: ListWithUserid;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsResponseRetrieveAListSchema: Schema<ListsResponseRetrieveAList> =
  s.object<ListsResponseRetrieveAList>(
    {
      list: s.optional(s.lazy(() => listWithUseridSchema)),
    },
    { additionalProperties: s.json() },
  );
