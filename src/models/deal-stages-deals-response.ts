import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealStagesDealsResponseSchema,
  type DealDealStagesDealsResponse,
} from "./deal-deal-stages-deals-response.js";

export type DealStagesDealsResponse = {
  deals?: DealDealStagesDealsResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesDealsResponseSchema: Schema<DealStagesDealsResponse> =
  s.object<DealStagesDealsResponse>(
    {
      deals: s.optional(s.array(s.lazy(() => dealDealStagesDealsResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
