import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Contacts404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contacts404ErrorSchema: Schema<Contacts404Error> = s.object<Contacts404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
