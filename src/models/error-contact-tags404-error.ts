import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorContactTags404Error = {
  /** @default 0 */
  status?: number;
  title?: string;
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorContactTags404ErrorSchema: Schema<ErrorContactTags404Error> =
  s.object<ErrorContactTags404Error>(
    {
      status: s.defaulted(s.int(), 0),
      title: s.optional(s.string()),
      detail: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
