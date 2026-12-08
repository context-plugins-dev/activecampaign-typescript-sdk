import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedResponses404ErrorRetrieveASavedresponse = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponses404ErrorRetrieveASavedresponseSchema: Schema<SavedResponses404ErrorRetrieveASavedresponse> =
  s.object<SavedResponses404ErrorRetrieveASavedresponse>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
