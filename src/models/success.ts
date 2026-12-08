import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Success = {
  url?: string;
  /** @default 0 */
  success?: number;
  message?: string;
  /** @default 0 */
  resultCode?: number;
  resultMessage?: string;
  resultOutput?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successSchema: Schema<Success> = s.object<Success>(
  {
    url: s.optional(s.string()),
    success: s.defaulted(s.int(), 0),
    message: s.optional(s.string()),
    resultCode: s.defaulted(s.int(), 0),
    resultMessage: s.optional(s.string()),
    resultOutput: s.optional(s.string()),
    _keysMap: {
      resultCode: "result_code",
      resultMessage: "result_message",
      resultOutput: "result_output",
    },
  },
  { additionalProperties: s.json() },
);
