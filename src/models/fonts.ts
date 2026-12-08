import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Fonts = {
  titleFont?: string;
  titleWeight?: string;
  bodyFont?: string;
  bodyWeight?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fontsSchema: Schema<Fonts> = s.object<Fonts>(
  {
    titleFont: s.optional(s.string()),
    titleWeight: s.optional(s.string()),
    bodyFont: s.optional(s.string()),
    bodyWeight: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
