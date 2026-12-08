import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealGroupSchema, type DealGroup } from "./deal-group.js";

export type DealGroupsRequest = {
  dealGroup?: DealGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsRequestSchema: Schema<DealGroupsRequest> = s.object<DealGroupsRequest>(
  {
    dealGroup: s.optional(s.lazy(() => dealGroupSchema)),
  },
  { additionalProperties: s.json() },
);
