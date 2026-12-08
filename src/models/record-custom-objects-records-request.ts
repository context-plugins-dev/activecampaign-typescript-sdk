import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldWithValueSchema, type FieldWithValue } from "./field-with-value.js";
import {
  relationshipsRecordCustomObjectsRecordsRequestSchema,
  type RelationshipsRecordCustomObjectsRecordsRequest,
} from "./relationships-record-custom-objects-records-request.js";

export type RecordCustomObjectsRecordsRequest = {
  /** The Record's id */
  id?: string;
  /** The Record's external id */
  externalId?: string;
  fields?: FieldWithValue[];
  relationships?: RelationshipsRecordCustomObjectsRecordsRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordCustomObjectsRecordsRequestSchema: Schema<RecordCustomObjectsRecordsRequest> =
  s.object<RecordCustomObjectsRecordsRequest>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithValueSchema))),
      relationships: s.optional(s.array(s.lazy(() => relationshipsRecordCustomObjectsRecordsRequestSchema))),
    },
    { additionalProperties: s.json() },
  );
