import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Personalizations400ErrorDeleteVariable = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizations400ErrorDeleteVariableSchema: Schema<Personalizations400ErrorDeleteVariable> =
  s.object<Personalizations400ErrorDeleteVariable>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
