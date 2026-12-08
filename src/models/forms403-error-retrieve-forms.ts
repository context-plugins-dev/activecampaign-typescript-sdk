import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Forms403ErrorRetrieveForms = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const forms403ErrorRetrieveFormsSchema: Schema<Forms403ErrorRetrieveForms> =
  s.object<Forms403ErrorRetrieveForms>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
