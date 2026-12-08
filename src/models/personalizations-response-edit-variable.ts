import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  personalizationPersonalizationsResponseEditVariableSchema,
  type PersonalizationPersonalizationsResponseEditVariable,
} from "./personalization-personalizations-response-edit-variable.js";

export type PersonalizationsResponseEditVariable = {
  personalization?: PersonalizationPersonalizationsResponseEditVariable;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationsResponseEditVariableSchema: Schema<PersonalizationsResponseEditVariable> =
  s.object<PersonalizationsResponseEditVariable>(
    {
      personalization: s.optional(s.lazy(() => personalizationPersonalizationsResponseEditVariableSchema)),
    },
    { additionalProperties: s.json() },
  );
