import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { savedResponseWithLdateSchema, type SavedResponseWithLdate } from "./saved-response-with-ldate.js";

export type SavedResponsesResponseGetASavedresponse = {
  savedResponse?: SavedResponseWithLdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const savedResponsesResponseGetASavedresponseSchema: Schema<SavedResponsesResponseGetASavedresponse> =
  s.object<SavedResponsesResponseGetASavedresponse>(
    {
      savedResponse: s.optional(s.lazy(() => savedResponseWithLdateSchema)),
    },
    { additionalProperties: s.json() },
  );
