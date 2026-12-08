import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksAccountCustomFieldDatum = {
  account?: string;
  accountCustomFieldMetum?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksAccountCustomFieldDatumSchema: Schema<LinksAccountCustomFieldDatum> =
  s.object<LinksAccountCustomFieldDatum>(
    {
      account: s.optional(s.string()),
      accountCustomFieldMetum: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
