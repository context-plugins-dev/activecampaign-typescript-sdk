import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcomOrderProducts404Error = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecomOrderProducts404ErrorSchema: Schema<EcomOrderProducts404Error> =
  s.object<EcomOrderProducts404Error>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
