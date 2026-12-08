import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Templates404ErrorRetrieveATemplate = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templates404ErrorRetrieveATemplateSchema: Schema<Templates404ErrorRetrieveATemplate> =
  s.object<Templates404ErrorRetrieveATemplate>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
