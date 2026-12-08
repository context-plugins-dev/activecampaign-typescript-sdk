import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealStagesDealsRequestSchema,
  type DealDealStagesDealsRequest,
} from "./deal-deal-stages-deals-request.js";

export type DealStagesDealsRequest = {
  deal?: DealDealStagesDealsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesDealsRequestSchema: Schema<DealStagesDealsRequest> = s.object<DealStagesDealsRequest>(
  {
    deal: s.optional(s.lazy(() => dealDealStagesDealsRequestSchema)),
  },
  { additionalProperties: s.json() },
);
