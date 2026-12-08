import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactActiveCampaignApiV3ContactsApiSchema,
  type ContactActiveCampaignApiV3ContactsApi,
} from "./contact-active-campaign-api-v3-contacts-api.js";

export type ContactsRequest = {
  contact?: ContactActiveCampaignApiV3ContactsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsRequestSchema: Schema<ContactsRequest> = s.object<ContactsRequest>(
  {
    contact: s.optional(s.lazy(() => contactActiveCampaignApiV3ContactsApiSchema)),
  },
  { additionalProperties: s.json() },
);
