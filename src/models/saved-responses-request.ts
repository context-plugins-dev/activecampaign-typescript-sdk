import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savedResponseSchema, type SavedResponse } from "./saved-response.js";

export type SavedResponsesRequest = {
  savedResponse?: SavedResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesRequestSchema: Schema<SavedResponsesRequest> = s.object<SavedResponsesRequest>(
  {
    savedResponse: s.optional(s.lazy(() => savedResponseSchema)),
  },
  { additionalProperties: s.json() },
);
