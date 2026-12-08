import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedResponses422ErrorUpdateASavedResponse = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponses422ErrorUpdateASavedResponseSchema: Schema<SavedResponses422ErrorUpdateASavedResponse> =
  s.object<SavedResponses422ErrorUpdateASavedResponse>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
