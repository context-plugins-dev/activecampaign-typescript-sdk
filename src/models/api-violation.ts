import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parametersSchema, type Parameters } from "./unions/parameters.js";

export type ApiViolation = {
  propertyPath: string;
  title: string;
  template: string;
  parameters: Parameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiViolationSchema: Schema<ApiViolation> = s.object<ApiViolation>(
  {
    propertyPath: s.string(),
    title: s.string(),
    template: s.string(),
    parameters: parametersSchema,
  },
  { additionalProperties: s.json() },
);
