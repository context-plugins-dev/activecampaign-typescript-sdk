import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksGroupLimit = {
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksGroupLimitSchema: Schema<LinksGroupLimit> = s.object<LinksGroupLimit>(
  {
    group: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
