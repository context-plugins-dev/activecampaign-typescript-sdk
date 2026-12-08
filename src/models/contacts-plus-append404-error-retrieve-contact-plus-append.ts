import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactsPlusAppend404ErrorRetrieveContactPlusAppend = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsPlusAppend404ErrorRetrieveContactPlusAppendSchema: Schema<ContactsPlusAppend404ErrorRetrieveContactPlusAppend> =
  s.object<ContactsPlusAppend404ErrorRetrieveContactPlusAppend>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
