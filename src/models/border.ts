import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Border = {
  /** @default 0 */
  width?: number;
  style?: string;
  color?: string;
  /** @default 0 */
  radius?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const borderSchema: Schema<Border> = s.object<Border>(
  {
    width: s.defaulted(s.int(), 0),
    style: s.optional(s.string()),
    color: s.optional(s.string()),
    radius: s.defaulted(s.int(), 0),
  },
  { additionalProperties: s.json() },
);
