import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionActiondata = {
  type?: string;
  email?: string;
  list?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionActiondataSchema: Schema<ActionActiondata> = s.object<ActionActiondata>(
  {
    type: s.optional(s.string()),
    email: s.optional(s.string()),
    list: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
