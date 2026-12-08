import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savedResponseSavedResponsesRequestSchema,
  type SavedResponseSavedResponsesRequest,
} from "./saved-response-saved-responses-request.js";

export type SavedResponsesRequestUpdateASavedResponse = {
  savedResponse?: SavedResponseSavedResponsesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesRequestUpdateASavedResponseSchema: Schema<SavedResponsesRequestUpdateASavedResponse> =
  s.object<SavedResponsesRequestUpdateASavedResponse>(
    {
      savedResponse: s.optional(s.lazy(() => savedResponseSavedResponsesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
