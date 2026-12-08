import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksAccountCustomFieldMetum = {
  accountCustomFieldData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksAccountCustomFieldMetumSchema: Schema<LinksAccountCustomFieldMetum> =
  s.object<LinksAccountCustomFieldMetum>(
    {
      accountCustomFieldData: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
