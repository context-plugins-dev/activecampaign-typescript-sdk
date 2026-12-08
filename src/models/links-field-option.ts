import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksFieldOption = {
  field?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksFieldOptionSchema: Schema<LinksFieldOption> = s.object<LinksFieldOption>(
  {
    field: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
