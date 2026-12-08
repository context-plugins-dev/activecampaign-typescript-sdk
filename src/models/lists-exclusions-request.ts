import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelSchema, type Channel } from "./channel.js";

export type ListsExclusionsRequest = {
  channel?: Channel;
  /**
   * String-qouted IDs of lists. This field should **only** be provided when `channel = "several"`.
   * For all other channel types, it must be either empty or omitted. If included for unsupported
   * channel types, a 422 HTTP error will be returned.
   */
  lists?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listsExclusionsRequestSchema: Schema<ListsExclusionsRequest> = s.object<ListsExclusionsRequest>(
  {
    channel: s.optional(s.lazy(() => channelSchema)),
    lists: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
