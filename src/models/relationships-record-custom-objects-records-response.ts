import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationshipsRecordCustomObjectsRecordsResponse = {
  account?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsRecordCustomObjectsRecordsResponseSchema: Schema<RelationshipsRecordCustomObjectsRecordsResponse> =
  s.object<RelationshipsRecordCustomObjectsRecordsResponse>(
    {
      account: s.optional(s.array(s.int())),
    },
    { additionalProperties: s.json() },
  );
