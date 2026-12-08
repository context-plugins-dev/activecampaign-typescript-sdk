import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { borderSchema, type Border } from "./border.js";
import { buttonSchema, type Button } from "./button.js";

export type Style = {
  background?: string;
  /** @default true */
  dark?: boolean;
  fontcolor?: string;
  layout?: string;
  border?: Border;
  /** @default 0 */
  width?: number;
  /** @default true */
  acBranding?: boolean;
  button?: Button;
  customcss?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const styleSchema: Schema<Style> = s.object<Style>(
  {
    background: s.optional(s.string()),
    dark: s.defaulted(s.boolean(), true),
    fontcolor: s.optional(s.string()),
    layout: s.optional(s.string()),
    border: s.optional(s.lazy(() => borderSchema)),
    width: s.defaulted(s.int(), 0),
    acBranding: s.defaulted(s.boolean(), true),
    button: s.optional(s.lazy(() => buttonSchema)),
    customcss: s.optional(s.string()),
    _keysMap: {
      acBranding: "ac_branding",
    },
  },
  { additionalProperties: s.json() },
);
