import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Action = {
  type?: string;
  email?: string;
  fromname?: string;
  fromemail?: string;
  subject?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSchema: Schema<Action> = s.object<Action>(
  {
    type: s.optional(s.string()),
    email: s.optional(s.string()),
    fromname: s.optional(s.string()),
    fromemail: s.optional(s.string()),
    subject: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
