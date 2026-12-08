import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithStatusSchema, type ErrorWithStatus } from "./error-with-status.js";

export type RecordsExternal400ErrorGetASingleRecordUsingExternalId = {
  errors?: ErrorWithStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordsExternal400ErrorGetASingleRecordUsingExternalIdSchema: Schema<RecordsExternal400ErrorGetASingleRecordUsingExternalId> =
  s.object<RecordsExternal400ErrorGetASingleRecordUsingExternalId>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
