import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recordCustomObjectsRecordsRequestSchema,
  type RecordCustomObjectsRecordsRequest,
} from "./record-custom-objects-records-request.js";

export type CustomObjectsRecordsRequest = {
  record?: RecordCustomObjectsRecordsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecordsRequestSchema: Schema<CustomObjectsRecordsRequest> =
  s.object<CustomObjectsRecordsRequest>(
    {
      record: s.optional(s.lazy(() => recordCustomObjectsRecordsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
