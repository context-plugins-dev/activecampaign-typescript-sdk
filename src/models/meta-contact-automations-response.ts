import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaContactAutomationsResponse = {
  total?: string;
  showcaseStats?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaContactAutomationsResponseSchema: Schema<MetaContactAutomationsResponse> =
  s.object<MetaContactAutomationsResponse>(
    {
      total: s.optional(s.string()),
      showcaseStats: s.optional(s.array(s.unknown())),
      _keysMap: {
        showcaseStats: "showcase_stats",
      },
    },
    { additionalProperties: s.json() },
  );
