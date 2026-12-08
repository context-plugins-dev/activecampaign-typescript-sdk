import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AiBroadcastResponse = {
  /** External identifier to track the request */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiBroadcastResponseSchema: Schema<AiBroadcastResponse> = s.object<AiBroadcastResponse>(
  {
    requestId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
