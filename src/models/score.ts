import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Score = {
  reltype?: string;
  name?: string;
  descript?: string;
  status?: string;
  cdate?: string;
  mdate?: string;
  links?: unknown[];
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scoreSchema: Schema<Score> = s.object<Score>(
  {
    reltype: s.optional(s.string()),
    name: s.optional(s.string()),
    descript: s.optional(s.string()),
    status: s.optional(s.string()),
    cdate: s.optional(s.string()),
    mdate: s.optional(s.string()),
    links: s.optional(s.array(s.unknown())),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
