import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordCustomObjectsRecordsResponseSchema,
  type RecordCustomObjectsRecordsResponse,
} from "./record-custom-objects-records-response.js";

export type CustomObjectsRecordsResponseCreateOrUpdateRecord = {
  record?: RecordCustomObjectsRecordsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecordsResponseCreateOrUpdateRecordSchema: Schema<CustomObjectsRecordsResponseCreateOrUpdateRecord> =
  s.object<CustomObjectsRecordsResponseCreateOrUpdateRecord>(
    {
      record: s.optional(s.lazy(() => recordCustomObjectsRecordsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
