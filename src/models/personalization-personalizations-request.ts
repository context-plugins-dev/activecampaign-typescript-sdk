import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PersonalizationPersonalizationsRequest = {
  /** tag name */
  tag?: string;
  /** Tag name */
  name?: string;
  /** "html" or "text" */
  format?: string;
  /** Personalization/Variable contents */
  content?: string;
  /** Comma-separated list of list ids (string), ie: "2,3,4,5" */
  listids?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const personalizationPersonalizationsRequestSchema: Schema<PersonalizationPersonalizationsRequest> =
  s.object<PersonalizationPersonalizationsRequest>(
    {
      tag: s.optional(s.string()),
      name: s.optional(s.string()),
      format: s.optional(s.string()),
      content: s.optional(s.string()),
      listids: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
