import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PageInputMeta = {
  /** @default 0 */
  segmentid?: number;
  /** @default 0 */
  formid?: number;
  /** @default 0 */
  listid?: number;
  /** @default 0 */
  tagid?: number;
  /** @default 0 */
  limit?: number;
  /** @default 0 */
  offset?: number;
  search?: unknown;
  sort?: unknown;
  /** @default 0 */
  seriesid?: number;
  /** @default 0 */
  waitid?: number;
  /** @default 0 */
  status?: number;
  /** @default 0 */
  forceQuery?: number;
  cacheid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageInputMetaSchema: Schema<PageInputMeta> = s.object<PageInputMeta>(
  {
    segmentid: s.defaulted(s.int(), 0),
    formid: s.defaulted(s.int(), 0),
    listid: s.defaulted(s.int(), 0),
    tagid: s.defaulted(s.int(), 0),
    limit: s.defaulted(s.int(), 0),
    offset: s.defaulted(s.int(), 0),
    search: s.optional(s.unknown()),
    sort: s.optional(s.unknown()),
    seriesid: s.defaulted(s.int(), 0),
    waitid: s.defaulted(s.int(), 0),
    status: s.defaulted(s.int(), 0),
    forceQuery: s.defaulted(s.int(), 0),
    cacheid: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
