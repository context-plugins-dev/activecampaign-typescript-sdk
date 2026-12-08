import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorDealStagesDeals422ErrorSchema,
  type ErrorDealStagesDeals422Error,
} from "./error-deal-stages-deals422-error.js";

export type DealStagesDeals422Error = {
  errors?: ErrorDealStagesDeals422Error[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesDeals422ErrorSchema: Schema<DealStagesDeals422Error> =
  s.object<DealStagesDeals422Error>(
    {
      errors: s.optional(s.array(s.lazy(() => errorDealStagesDeals422ErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
