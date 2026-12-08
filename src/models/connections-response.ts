import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionConnectionsResponseSchema,
  type ConnectionConnectionsResponse,
} from "./connection-connections-response.js";

export type ConnectionsResponse = {
  connection?: ConnectionConnectionsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsResponseSchema: Schema<ConnectionsResponse> = s.object<ConnectionsResponse>(
  {
    connection: s.optional(s.lazy(() => connectionConnectionsResponseSchema)),
  },
  { additionalProperties: s.json() },
);
