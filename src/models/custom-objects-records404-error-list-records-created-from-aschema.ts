import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomObjectsRecords404ErrorListRecordsCreatedFromASchema = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecords404ErrorListRecordsCreatedFromASchemaSchema: Schema<CustomObjectsRecords404ErrorListRecordsCreatedFromASchema> =
  s.object<CustomObjectsRecords404ErrorListRecordsCreatedFromASchema>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
