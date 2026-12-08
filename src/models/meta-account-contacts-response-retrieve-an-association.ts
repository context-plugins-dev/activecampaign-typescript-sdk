import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryLogSchema, type QueryLog } from "./query-log.js";

export type MetaAccountContactsResponseRetrieveAnAssociation = {
  queryLog?: QueryLog;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaAccountContactsResponseRetrieveAnAssociationSchema: Schema<MetaAccountContactsResponseRetrieveAnAssociation> =
  s.object<MetaAccountContactsResponseRetrieveAnAssociation>(
    {
      queryLog: s.optional(s.lazy(() => queryLogSchema)),
    },
    { additionalProperties: s.json() },
  );
