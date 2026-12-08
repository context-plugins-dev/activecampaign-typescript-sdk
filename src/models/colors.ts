import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Colors = {
  primary?: string;
  lightBackground?: string;
  darkBackground?: string;
  accents?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const colorsSchema: Schema<Colors> = s.object<Colors>(
  {
    primary: s.optional(s.string()),
    lightBackground: s.optional(s.string()),
    darkBackground: s.optional(s.string()),
    accents: s.optional(s.array(s.unknown())),
  },
  { additionalProperties: s.json() },
);
