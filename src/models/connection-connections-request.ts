import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionConnectionsRequest = {
  /** The name of the service. */
  service?: string;
  /** The id of the account in the external service. */
  externalid?: string;
  /** The name associated with the account in the external service. */
  name?: string;
  /** The URL to a logo image for the third-party service. */
  logoUrl?: string;
  /** The link to the third-party integrator's site. */
  linkUrl?: string;
  /** The status of the connection (0 = error; 1 = connected) */
  status?: number;
  /** The status of a sync triggered on the connection (0 = sync stopped; 1 = sync running). */
  syncStatus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionConnectionsRequestSchema: Schema<ConnectionConnectionsRequest> =
  s.object<ConnectionConnectionsRequest>(
    {
      service: s.optional(s.string()),
      externalid: s.optional(s.string()),
      name: s.optional(s.string()),
      logoUrl: s.optional(s.string()),
      linkUrl: s.optional(s.string()),
      status: s.optional(s.int()),
      syncStatus: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
