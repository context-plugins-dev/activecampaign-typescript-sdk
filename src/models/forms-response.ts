import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formSchema, type Form } from "./form.js";

export type FormsResponse = {
  form?: Form;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formsResponseSchema: Schema<FormsResponse> = s.object<FormsResponse>(
  {
    form: s.optional(s.lazy(() => formSchema)),
  },
  { additionalProperties: s.json() },
);
