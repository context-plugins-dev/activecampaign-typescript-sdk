import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealStageDealStagesRequestUpdateADealStageSchema,
  type DealStageDealStagesRequestUpdateADealStage,
} from "./deal-stage-deal-stages-request-update-adeal-stage.js";

export type DealStagesRequestUpdateADealStage = {
  dealStage?: DealStageDealStagesRequestUpdateADealStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesRequestUpdateADealStageSchema: Schema<DealStagesRequestUpdateADealStage> =
  s.object<DealStagesRequestUpdateADealStage>(
    {
      dealStage: s.optional(s.lazy(() => dealStageDealStagesRequestUpdateADealStageSchema)),
    },
    { additionalProperties: s.json() },
  );
