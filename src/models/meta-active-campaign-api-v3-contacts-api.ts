import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pageInputSchema, type PageInput } from "./page-input.js";

export type MetaActiveCampaignApiV3ContactsApi = {
  total?: string;
  pageInput?: PageInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignApiV3ContactsApiSchema: Schema<MetaActiveCampaignApiV3ContactsApi> =
  s.object<MetaActiveCampaignApiV3ContactsApi>(
    {
      total: s.optional(s.string()),
      pageInput: s.optional(s.lazy(() => pageInputSchema)),
      _keysMap: {
        pageInput: "page_input",
      },
    },
    { additionalProperties: s.json() },
  );
