import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksListGroup = {
  list?: string;
  group?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksListGroupSchema: Schema<LinksListGroup> = s.object<LinksListGroup>(
  {
    list: s.optional(s.string()),
    group: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
