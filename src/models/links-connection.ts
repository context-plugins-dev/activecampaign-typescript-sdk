import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksConnection = {
  options?: string;
  customers?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksConnectionSchema: Schema<LinksConnection> = s.object<LinksConnection>(
  {
    options: s.optional(s.string()),
    customers: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
