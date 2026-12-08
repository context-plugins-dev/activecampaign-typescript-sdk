import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savedResponseSavedResponsesResponseSchema,
  type SavedResponseSavedResponsesResponse,
} from "./saved-response-saved-responses-response.js";

export type SavedResponsesResponse = {
  savedResponse?: SavedResponseSavedResponsesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesResponseSchema: Schema<SavedResponsesResponse> = s.object<SavedResponsesResponse>(
  {
    savedResponse: s.optional(s.lazy(() => savedResponseSavedResponsesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
