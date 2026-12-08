import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionConnectionsResponseListAllConnectionsSchema,
  type ConnectionConnectionsResponseListAllConnections,
} from "./connection-connections-response-list-all-connections.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type ConnectionsResponseListAllConnections = {
  connections?: ConnectionConnectionsResponseListAllConnections[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsResponseListAllConnectionsSchema: Schema<ConnectionsResponseListAllConnections> =
  s.object<ConnectionsResponseListAllConnections>(
    {
      connections: s.optional(s.array(s.lazy(() => connectionConnectionsResponseListAllConnectionsSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
