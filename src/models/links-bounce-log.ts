import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LinksBounceLog = {
  bounce?: string;
  contact?: string;
  campaign?: string;
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksBounceLogSchema: Schema<LinksBounceLog> = s.object<LinksBounceLog>(
  {
    bounce: s.optional(s.string()),
    contact: s.optional(s.string()),
    campaign: s.optional(s.string()),
    message: s.optional(s.string()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
