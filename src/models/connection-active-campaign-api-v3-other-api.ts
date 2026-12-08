import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionActiveCampaignApiV3OtherApi = {
  /** The name of the service. */
  service: string;
  /** The id of the account in the external service. */
  externalid: string;
  /**
   * The name associated with the account in the external service. Often this will be a company name
   * (e.g., 'My Toystore, Inc.').
   */
  name: string;
  /** The URL to a logo image for the external service. */
  logoUrl: string;
  /**
   * The URL to a page where the integration with the external service can be managed in the
   * third-party's website.
   */
  linkUrl: string;
  /** The ID of list where new contacts from connection will be synced */
  listId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionActiveCampaignApiV3OtherApiSchema: Schema<ConnectionActiveCampaignApiV3OtherApi> =
  s.object<ConnectionActiveCampaignApiV3OtherApi>(
    {
      service: s.string(),
      externalid: s.string(),
      name: s.string(),
      logoUrl: s.string(),
      linkUrl: s.string(),
      listId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
