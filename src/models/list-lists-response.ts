import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3ListsApiSchema,
  type LinksActiveCampaignApiV3ListsApi,
} from "./links-active-campaign-api-v3-lists-api.js";

export type ListListsResponse = {
  name?: string;
  stringid?: string;
  cdate?: string;
  udate?: string;
  links?: LinksActiveCampaignApiV3ListsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listListsResponseSchema: Schema<ListListsResponse> = s.object<ListListsResponse>(
  {
    name: s.optional(s.string()),
    stringid: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3ListsApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
