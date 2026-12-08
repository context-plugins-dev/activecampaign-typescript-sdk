import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateSchema, type Template } from "./template.js";

export type TemplatesResponse = {
  template?: Template;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templatesResponseSchema: Schema<TemplatesResponse> = s.object<TemplatesResponse>(
  {
    template: s.optional(s.lazy(() => templateSchema)),
  },
  { additionalProperties: s.json() },
);
