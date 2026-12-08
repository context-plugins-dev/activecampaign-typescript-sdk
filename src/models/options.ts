import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Options = {
  /** @default true */
  blanksOverwrite?: boolean;
  confaction?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optionsSchema: Schema<Options> = s.object<Options>(
  {
    blanksOverwrite: s.defaulted(s.boolean(), true),
    confaction: s.optional(s.string()),
    _keysMap: {
      blanksOverwrite: "blanks_overwrite",
    },
  },
  { additionalProperties: s.json() },
);
