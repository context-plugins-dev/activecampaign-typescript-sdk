import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  personalizationPersonalizationsResponseRetrieveVariableSchema,
  type PersonalizationPersonalizationsResponseRetrieveVariable,
} from "./personalization-personalizations-response-retrieve-variable.js";

export type PersonalizationsResponseRetrieveVariable = {
  personalization?: PersonalizationPersonalizationsResponseRetrieveVariable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationsResponseRetrieveVariableSchema: Schema<PersonalizationsResponseRetrieveVariable> =
  s.object<PersonalizationsResponseRetrieveVariable>(
    {
      personalization: s.optional(
        s.lazy(() => personalizationPersonalizationsResponseRetrieveVariableSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
