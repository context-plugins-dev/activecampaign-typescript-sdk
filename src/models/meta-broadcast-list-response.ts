import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaBroadcastListResponse = {
  /** Total number of broadcasts */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaBroadcastListResponseSchema: Schema<MetaBroadcastListResponse> =
  s.object<MetaBroadcastListResponse>(
    {
      total: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
