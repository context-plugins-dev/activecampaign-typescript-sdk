import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksDealCustomFieldDatum = {
  deal?: string;
  dealCustomFieldMetum?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksDealCustomFieldDatumSchema: Schema<LinksDealCustomFieldDatum> =
  s.object<LinksDealCustomFieldDatum>(
    {
      deal: s.optional(s.string()),
      dealCustomFieldMetum: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
