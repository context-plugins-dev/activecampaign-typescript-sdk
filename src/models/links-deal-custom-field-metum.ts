import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealCustomFieldMetum = {
  dealCustomFieldData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealCustomFieldMetumSchema: Schema<LinksDealCustomFieldMetum> =
  s.object<LinksDealCustomFieldMetum>(
    {
      dealCustomFieldData: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
