import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionActiveCampaignApiV3OtherApiSchema,
  type ConnectionActiveCampaignApiV3OtherApi,
} from "./connection-active-campaign-api-v3-other-api.js";

export type ConnectionsRequest = {
  connection?: ConnectionActiveCampaignApiV3OtherApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsRequestSchema: Schema<ConnectionsRequest> = s.object<ConnectionsRequest>(
  {
    connection: s.optional(s.lazy(() => connectionActiveCampaignApiV3OtherApiSchema)),
  },
  { additionalProperties: s.json() },
);
