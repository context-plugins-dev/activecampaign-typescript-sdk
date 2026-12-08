import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PageDo = {
  currentPage?: number;
  /** Last page of results */
  lastPage?: number;
  perPage?: number;
  /** The total number of matches */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageDoSchema: Schema<PageDo> = s.object<PageDo>(
  {
    currentPage: s.optional(s.int()),
    lastPage: s.optional(s.int()),
    perPage: s.optional(s.int()),
    total: s.optional(s.int()),
    _keysMap: {
      currentPage: "current_page",
      lastPage: "last_page",
      perPage: "per_page",
    },
  },
  { additionalProperties: s.json() },
);
