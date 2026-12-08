import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Snapshot = {
  campaigns?: number;
  sends?: number;
  deliveries?: number;
  clicks?: number;
  replies?: number;
  failures?: number;
  optOuts?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>(
  {
    campaigns: s.optional(s.int()),
    sends: s.optional(s.int()),
    deliveries: s.optional(s.int()),
    clicks: s.optional(s.int()),
    replies: s.optional(s.int()),
    failures: s.optional(s.int()),
    optOuts: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
