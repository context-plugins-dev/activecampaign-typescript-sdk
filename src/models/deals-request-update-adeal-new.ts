import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealDealsRequestSchema, type DealDealsRequest } from "./deal-deals-request.js";

export type DealsRequestUpdateADealNew = {
  deal?: DealDealsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsRequestUpdateADealNewSchema: Schema<DealsRequestUpdateADealNew> =
  s.object<DealsRequestUpdateADealNew>(
    {
      deal: s.optional(s.lazy(() => dealDealsRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
