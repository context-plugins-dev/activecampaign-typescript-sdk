import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionSchema, type Exclusion } from "./exclusion.js";
import {
  metaListsExclusionsResponseSchema,
  type MetaListsExclusionsResponse,
} from "./meta-lists-exclusions-response.js";

export type ListsExclusionsResponseExclusionsRetrieveAList = {
  exclusions?: Exclusion[];
  meta?: MetaListsExclusionsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusionsResponseExclusionsRetrieveAListSchema: Schema<ListsExclusionsResponseExclusionsRetrieveAList> =
  s.object<ListsExclusionsResponseExclusionsRetrieveAList>(
    {
      exclusions: s.optional(s.array(s.lazy(() => exclusionSchema))),
      meta: s.optional(s.lazy(() => metaListsExclusionsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
