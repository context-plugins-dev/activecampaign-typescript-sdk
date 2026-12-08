import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorListsExclusions422ErrorSchema,
  type ErrorListsExclusions422Error,
} from "./error-lists-exclusions422-error.js";

export type ListsExclusions422ErrorModel = {
  errors?: ErrorListsExclusions422Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusions422ErrorModelSchema: Schema<ListsExclusions422ErrorModel> =
  s.object<ListsExclusions422ErrorModel>(
    {
      errors: s.optional(s.array(s.lazy(() => errorListsExclusions422ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
