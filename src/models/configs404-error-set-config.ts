import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Configs404ErrorSetConfig = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configs404ErrorSetConfigSchema: Schema<Configs404ErrorSetConfig> =
  s.object<Configs404ErrorSetConfig>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
