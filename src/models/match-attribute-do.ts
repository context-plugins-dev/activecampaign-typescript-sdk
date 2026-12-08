import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchAttributeDo = {
  createdTimestamp?: Date;
  /** The ContactId that was evaluated against the Segment */
  entityId?: string;
  /** True if the Contact matches the Segment. False otherwise */
  match?: boolean;
  /** The SegmentId that the Contact was evaluated against */
  segmentId?: string;
  segmentTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchAttributeDoSchema: Schema<MatchAttributeDo> = s.object<MatchAttributeDo>(
  {
    createdTimestamp: s.optional(s.dateTime()),
    entityId: s.optional(s.string()),
    match: s.optional(s.boolean()),
    segmentId: s.optional(s.string()),
    segmentTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      createdTimestamp: "created_timestamp",
      entityId: "entity_id",
      segmentId: "segment_id",
      segmentTimestamp: "segment_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
