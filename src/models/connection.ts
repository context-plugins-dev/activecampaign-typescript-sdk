import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksConnectionSchema, type LinksConnection } from "./links-connection.js";

export type Connection = {
  service?: string;
  externalid?: string;
  name?: string;
  isInternal?: string;
  connectionType?: string;
  status?: string;
  syncStatus?: string;
  syncRequestTime?: unknown;
  syncStartTime?: unknown;
  lastSync?: unknown;
  logoUrl?: string;
  linkUrl?: string;
  cdate?: string;
  udate?: string;
  credentialExpiration?: unknown;
  links?: LinksConnection;
  id?: string;
  serviceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionSchema: Schema<Connection> = s.object<Connection>(
  {
    service: s.optional(s.string()),
    externalid: s.optional(s.string()),
    name: s.optional(s.string()),
    isInternal: s.optional(s.string()),
    connectionType: s.optional(s.string()),
    status: s.optional(s.string()),
    syncStatus: s.optional(s.string()),
    syncRequestTime: s.optional(s.unknown()),
    syncStartTime: s.optional(s.unknown()),
    lastSync: s.optional(s.unknown()),
    logoUrl: s.optional(s.string()),
    linkUrl: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    credentialExpiration: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksConnectionSchema)),
    id: s.optional(s.string()),
    serviceName: s.optional(s.string()),
    _keysMap: {
      syncRequestTime: "sync_request_time",
      syncStartTime: "sync_start_time",
    },
  },
  { additionalProperties: s.json() },
);
