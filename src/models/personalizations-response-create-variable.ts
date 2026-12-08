import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  personalizationPersonalizationsResponseSchema,
  type PersonalizationPersonalizationsResponse,
} from "./personalization-personalizations-response.js";

export type PersonalizationsResponseCreateVariable = {
  personalization?: PersonalizationPersonalizationsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationsResponseCreateVariableSchema: Schema<PersonalizationsResponseCreateVariable> =
  s.object<PersonalizationsResponseCreateVariable>(
    {
      personalization: s.optional(s.lazy(() => personalizationPersonalizationsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
