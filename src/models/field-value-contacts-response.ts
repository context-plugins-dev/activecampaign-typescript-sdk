import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3ContactsApiSchema,
  type LinksActiveCampaignApiV3ContactsApi,
} from "./links-active-campaign-api-v3-contacts-api.js";

export type FieldValueContactsResponse = {
  contact?: string;
  field?: string;
  value?: unknown;
  cdate?: string;
  udate?: string;
  links?: LinksActiveCampaignApiV3ContactsApi;
  id?: string;
  owner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldValueContactsResponseSchema: Schema<FieldValueContactsResponse> =
  s.object<FieldValueContactsResponse>(
    {
      contact: s.optional(s.string()),
      field: s.optional(s.string()),
      value: s.optional(s.unknown()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3ContactsApiSchema)),
      id: s.optional(s.string()),
      owner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
