import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { borderSchema, type Border } from "./border.js";

export type Button = {
  /** @default 0 */
  padding?: number;
  background?: string;
  fontcolor?: string;
  border?: Border;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buttonSchema: Schema<Button> = s.object<Button>(
  {
    padding: s.defaulted(s.int(), 0),
    background: s.optional(s.string()),
    fontcolor: s.optional(s.string()),
    border: s.optional(s.lazy(() => borderSchema)),
  },
  { additionalProperties: s.json() },
);
