import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealStageDealStagesResponseSchema,
  type DealStageDealStagesResponse,
} from "./deal-stage-deal-stages-response.js";

export type DealStagesResponse = {
  dealStage?: DealStageDealStagesResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesResponseSchema: Schema<DealStagesResponse> = s.object<DealStagesResponse>(
  {
    dealStage: s.optional(s.lazy(() => dealStageDealStagesResponseSchema)),
  },
  { additionalProperties: s.json() },
);
