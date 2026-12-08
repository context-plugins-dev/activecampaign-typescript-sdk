import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  savedResponseSavedResponsesResponseUpdateASavedResponseSchema,
  type SavedResponseSavedResponsesResponseUpdateASavedResponse,
} from "./saved-response-saved-responses-response-update-asaved-response.js";

export type SavedResponsesResponseUpdateASavedResponse = {
  savedResponse?: SavedResponseSavedResponsesResponseUpdateASavedResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesResponseUpdateASavedResponseSchema: Schema<SavedResponsesResponseUpdateASavedResponse> =
  s.object<SavedResponsesResponseUpdateASavedResponse>(
    {
      savedResponse: s.optional(s.lazy(() => savedResponseSavedResponsesResponseUpdateASavedResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
