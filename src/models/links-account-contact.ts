import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksAccountContact = {
  account?: string;
  contact?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksAccountContactSchema: Schema<LinksAccountContact> = s.object<LinksAccountContact>(
  {
    account: s.optional(s.string()),
    contact: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
