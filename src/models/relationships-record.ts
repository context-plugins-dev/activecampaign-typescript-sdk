import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RelationshipsRecord = {
  primaryContact?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsRecordSchema: Schema<RelationshipsRecord> = s.object<RelationshipsRecord>(
  {
    primaryContact: s.optional(s.array(s.string())),
    _keysMap: {
      primaryContact: "primary-contact",
    },
  },
  { additionalProperties: s.json() },
);
