import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SavedResponseSavedResponsesRequest = {
  /** Title of the saved response being updated */
  title?: string;
  /** Subject of the saved response being updated */
  subject?: string;
  /** Body of the saved response being updated */
  body?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponseSavedResponsesRequestSchema: Schema<SavedResponseSavedResponsesRequest> =
  s.object<SavedResponseSavedResponsesRequest>(
    {
      title: s.optional(s.string()),
      subject: s.optional(s.string()),
      body: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
