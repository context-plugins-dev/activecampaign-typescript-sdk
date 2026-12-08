import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationshipsRecordCustomObjectsRecordsRequest = {
  /** List of Contact integers */
  primaryContact?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsRecordCustomObjectsRecordsRequestSchema: Schema<RelationshipsRecordCustomObjectsRecordsRequest> =
  s.object<RelationshipsRecordCustomObjectsRecordsRequest>(
    {
      primaryContact: s.optional(s.array(s.int())),
      _keysMap: {
        primaryContact: "primary-contact",
      },
    },
    { additionalProperties: s.json() },
  );
