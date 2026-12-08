import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Exclusion = {
  id?: string;
  matchPhrase?: string;
  matchType?: string;
  channel?: string;
  /** @default true */
  hidden?: boolean;
  lists?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exclusionSchema: Schema<Exclusion> = s.object<Exclusion>(
  {
    id: s.optional(s.string()),
    matchPhrase: s.optional(s.string()),
    matchType: s.optional(s.string()),
    channel: s.optional(s.string()),
    hidden: s.defaulted(s.boolean(), true),
    lists: s.optional(s.array(s.unknown())),
  },
  { additionalProperties: s.json() },
);
