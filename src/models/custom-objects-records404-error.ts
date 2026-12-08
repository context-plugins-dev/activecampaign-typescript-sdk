import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomObjectsRecords404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsRecords404ErrorSchema: Schema<CustomObjectsRecords404Error> =
  s.object<CustomObjectsRecords404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
