import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksContactTag = {
  contact?: string;
  tag?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksContactTagSchema: Schema<LinksContactTag> = s.object<LinksContactTag>(
  {
    contact: s.optional(s.string()),
    tag: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
