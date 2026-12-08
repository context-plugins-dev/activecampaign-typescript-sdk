import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionConnectionsRequestSchema,
  type ConnectionConnectionsRequest,
} from "./connection-connections-request.js";

export type ConnectionsRequestUpdateConnection = {
  connection?: ConnectionConnectionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsRequestUpdateConnectionSchema: Schema<ConnectionsRequestUpdateConnection> =
  s.object<ConnectionsRequestUpdateConnection>(
    {
      connection: s.optional(s.lazy(() => connectionConnectionsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
