import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealDealStagesDealsRequest = {
  /** Target deal stage's id to move deals to */
  stage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealDealStagesDealsRequestSchema: Schema<DealDealStagesDealsRequest> =
  s.object<DealDealStagesDealsRequest>(
    {
      stage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
