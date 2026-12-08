import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionConnectionsResponseUpdateConnectionSchema,
  type ConnectionConnectionsResponseUpdateConnection,
} from "./connection-connections-response-update-connection.js";

export type ConnectionsResponseUpdateConnection = {
  connection?: ConnectionConnectionsResponseUpdateConnection;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsResponseUpdateConnectionSchema: Schema<ConnectionsResponseUpdateConnection> =
  s.object<ConnectionsResponseUpdateConnection>(
    {
      connection: s.optional(s.lazy(() => connectionConnectionsResponseUpdateConnectionSchema)),
    },
    { additionalProperties: s.json() },
  );
