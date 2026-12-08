import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IconsSchema = {
  /** URI location of the default icon shown on Schema */
  default?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iconsSchemaSchema: Schema<IconsSchema> = s.object<IconsSchema>(
  {
    default: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
