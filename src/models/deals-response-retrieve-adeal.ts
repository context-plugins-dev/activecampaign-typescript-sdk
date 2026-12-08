import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealDealsResponseRetrieveADealSchema,
  type DealDealsResponseRetrieveADeal,
} from "./deal-deals-response-retrieve-adeal.js";

export type DealsResponseRetrieveADeal = {
  deal?: DealDealsResponseRetrieveADeal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealsResponseRetrieveADealSchema: Schema<DealsResponseRetrieveADeal> =
  s.object<DealsResponseRetrieveADeal>(
    {
      deal: s.optional(s.lazy(() => dealDealsResponseRetrieveADealSchema)),
    },
    { additionalProperties: s.json() },
  );
