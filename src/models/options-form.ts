import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OptionsForm = {
  /** @default true */
  blanksOverwrite?: boolean;
  confaction?: string;
  /** @default true */
  sendoptin?: boolean;
  /** @default 0 */
  optinId?: number;
  /** @default true */
  optinCreated?: boolean;
  confform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optionsFormSchema: Schema<OptionsForm> = s.object<OptionsForm>(
  {
    blanksOverwrite: s.defaulted(s.boolean(), true),
    confaction: s.optional(s.string()),
    sendoptin: s.defaulted(s.boolean(), true),
    optinId: s.defaulted(s.int(), 0),
    optinCreated: s.defaulted(s.boolean(), true),
    confform: s.optional(s.string()),
    _keysMap: {
      blanksOverwrite: "blanks_overwrite",
      optinId: "optin_id",
      optinCreated: "optin_created",
    },
  },
  { additionalProperties: s.json() },
);
