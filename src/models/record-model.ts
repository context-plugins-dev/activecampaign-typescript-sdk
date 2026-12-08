import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fieldWithValueWithValueAsNumberSchema,
  type FieldWithValueWithValueAsNumber,
} from "./field-with-value-with-value-as-number.js";
import { relationshipsRecordSchema, type RelationshipsRecord } from "./relationships-record.js";

export type RecordModel = {
  id?: string;
  externalId?: string;
  schemaId?: string;
  fields?: FieldWithValueWithValueAsNumber[];
  relationships?: RelationshipsRecord;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    id: s.optional(s.string()),
    externalId: s.optional(s.string()),
    schemaId: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => fieldWithValueWithValueAsNumberSchema))),
    relationships: s.optional(s.lazy(() => relationshipsRecordSchema)),
    createdTimestamp: s.optional(s.string()),
    updatedTimestamp: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
