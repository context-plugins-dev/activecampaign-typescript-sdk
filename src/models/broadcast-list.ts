import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BroadcastList = {
  id?: number;
  name?: string;
  subscriberCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const broadcastListSchema: Schema<BroadcastList> = s.object<BroadcastList>(
  {
    id: s.optional(s.int()),
    name: s.optional(s.string()),
    subscriberCount: s.optional(s.int()),
    _keysMap: {
      subscriberCount: "subscriber_count",
    },
  },
  { additionalProperties: s.json() },
);
