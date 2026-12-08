import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Reply = {
  message?: string;
  /** Timestamp in CST */
  date?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replySchema: Schema<Reply> = s.object<Reply>(
  {
    message: s.optional(s.string()),
    date: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
