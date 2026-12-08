import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  segmentCountHistoryAttributeDoSchema,
  type SegmentCountHistoryAttributeDo,
} from "./segment-count-history-attribute-do.js";
import { typeSchema, type Type } from "./type.js";

export type SegmentCountHistoryDataDo = {
  /** Object that summarises the results of a segment's evaluation request */
  attributes?: SegmentCountHistoryAttributeDo;
  /** Epoch timestamp the count was recorded at */
  id?: string;
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentCountHistoryDataDoSchema: Schema<SegmentCountHistoryDataDo> =
  s.object<SegmentCountHistoryDataDo>(
    {
      attributes: s.optional(s.lazy(() => segmentCountHistoryAttributeDoSchema)),
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSchema)),
    },
    { additionalProperties: s.json() },
  );
