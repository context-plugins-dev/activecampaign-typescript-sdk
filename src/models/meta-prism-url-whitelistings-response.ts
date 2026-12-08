import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaPrismUrlWhitelistingsResponse = {
  /** @default 0 */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaPrismUrlWhitelistingsResponseSchema: Schema<MetaPrismUrlWhitelistingsResponse> =
  s.object<MetaPrismUrlWhitelistingsResponse>(
    {
      total: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
