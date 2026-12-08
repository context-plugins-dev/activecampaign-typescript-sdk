import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  personalizationPersonalizationsRequestSchema,
  type PersonalizationPersonalizationsRequest,
} from "./personalization-personalizations-request.js";

export type PersonalizationsRequest = {
  personalization?: PersonalizationPersonalizationsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationsRequestSchema: Schema<PersonalizationsRequest> =
  s.object<PersonalizationsRequest>(
    {
      personalization: s.optional(s.lazy(() => personalizationPersonalizationsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
