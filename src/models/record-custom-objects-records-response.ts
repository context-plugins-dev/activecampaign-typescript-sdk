import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldWithValueWithValueAsNumberSchema,
  type FieldWithValueWithValueAsNumber,
} from "./field-with-value-with-value-as-number.js";
import {
  relationshipsRecordCustomObjectsRecordsResponseSchema,
  type RelationshipsRecordCustomObjectsRecordsResponse,
} from "./relationships-record-custom-objects-records-response.js";

export type RecordCustomObjectsRecordsResponse = {
  id?: string;
  externalId?: string;
  schemaId?: string;
  fields?: FieldWithValueWithValueAsNumber[];
  relationships?: RelationshipsRecordCustomObjectsRecordsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordCustomObjectsRecordsResponseSchema: Schema<RecordCustomObjectsRecordsResponse> =
  s.object<RecordCustomObjectsRecordsResponse>(
    {
      id: s.optional(s.string()),
      externalId: s.optional(s.string()),
      schemaId: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => fieldWithValueWithValueAsNumberSchema))),
      relationships: s.optional(s.lazy(() => relationshipsRecordCustomObjectsRecordsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
