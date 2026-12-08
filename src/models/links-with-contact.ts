import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksWithContact = {
  contact?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksWithContactSchema: Schema<LinksWithContact> = s.object<LinksWithContact>(
  {
    contact: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
