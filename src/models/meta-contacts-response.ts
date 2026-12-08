import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageInputMetaSchema, type PageInputMeta } from "./page-input-meta.js";

export type MetaContactsResponse = {
  total?: string;
  pageInput?: PageInputMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaContactsResponseSchema: Schema<MetaContactsResponse> = s.object<MetaContactsResponse>(
  {
    total: s.optional(s.string()),
    pageInput: s.optional(s.lazy(() => pageInputMetaSchema)),
    _keysMap: {
      pageInput: "page_input",
    },
  },
  { additionalProperties: s.json() },
);
