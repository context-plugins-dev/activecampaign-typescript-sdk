import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3OtherApiSchema,
  type LinksActiveCampaignApiV3OtherApi,
} from "./links-active-campaign-api-v3-other-api.js";

export type ConnectionConnectionsResponseListAllConnections = {
  service?: string;
  externalid?: string;
  name?: string;
  isInternal?: string;
  status?: string;
  syncStatus?: string;
  lastSync?: string;
  logoUrl?: string;
  linkUrl?: string;
  listId?: string;
  cdate?: string;
  udate?: string;
  links?: LinksActiveCampaignApiV3OtherApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionConnectionsResponseListAllConnectionsSchema: Schema<ConnectionConnectionsResponseListAllConnections> =
  s.object<ConnectionConnectionsResponseListAllConnections>(
    {
      service: s.optional(s.string()),
      externalid: s.optional(s.string()),
      name: s.optional(s.string()),
      isInternal: s.optional(s.string()),
      status: s.optional(s.string()),
      syncStatus: s.optional(s.string()),
      lastSync: s.optional(s.string()),
      logoUrl: s.optional(s.string()),
      linkUrl: s.optional(s.string()),
      listId: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3OtherApiSchema)),
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
