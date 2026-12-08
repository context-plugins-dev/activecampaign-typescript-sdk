import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithStatusSchema, type ErrorWithStatus } from "./error-with-status.js";

export type CustomObjectsRecordsExternal400Error = {
  errors?: ErrorWithStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecordsExternal400ErrorSchema: Schema<CustomObjectsRecordsExternal400Error> =
  s.object<CustomObjectsRecordsExternal400Error>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
