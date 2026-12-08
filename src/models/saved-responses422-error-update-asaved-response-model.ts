import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedResponses422ErrorUpdateASavedResponseModel = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponses422ErrorUpdateASavedResponseModelSchema: Schema<SavedResponses422ErrorUpdateASavedResponseModel> =
  s.object<SavedResponses422ErrorUpdateASavedResponseModel>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
