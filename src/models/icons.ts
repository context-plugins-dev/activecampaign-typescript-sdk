import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Icons = {
  default?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iconsSchema: Schema<Icons> = s.object<Icons>(
  {
    default: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
