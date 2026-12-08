import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithStatusSchema, type ErrorWithStatus } from "./error-with-status.js";

export type DealsBulkUpdate422ErrorBulkUpdateDealOwners = {
  errors?: ErrorWithStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsBulkUpdate422ErrorBulkUpdateDealOwnersSchema: Schema<DealsBulkUpdate422ErrorBulkUpdateDealOwners> =
  s.object<DealsBulkUpdate422ErrorBulkUpdateDealOwners>(
    {
      errors: s.optional(s.array(s.lazy(() => errorWithStatusSchema))),
    },
    { additionalProperties: s.json() },
  );
