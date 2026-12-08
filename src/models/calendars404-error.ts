import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Calendars404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendars404ErrorSchema: Schema<Calendars404Error> = s.object<Calendars404Error>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
