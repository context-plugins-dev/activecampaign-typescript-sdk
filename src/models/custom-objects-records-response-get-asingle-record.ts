import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type CustomObjectsRecordsResponseGetASingleRecord = {
  record?: RecordModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecordsResponseGetASingleRecordSchema: Schema<CustomObjectsRecordsResponseGetASingleRecord> =
  s.object<CustomObjectsRecordsResponseGetASingleRecord>(
    {
      record: s.optional(s.lazy(() => recordModelSchema)),
    },
    { additionalProperties: s.json() },
  );
