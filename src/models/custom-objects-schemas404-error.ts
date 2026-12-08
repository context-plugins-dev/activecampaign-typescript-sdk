import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomObjectsSchemas404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customObjectsSchemas404ErrorSchema: Schema<CustomObjectsSchemas404Error> =
  s.object<CustomObjectsSchemas404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
