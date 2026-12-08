import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealStageWithCdateAsStringSchema,
  type DealStageWithCdateAsString,
} from "./deal-stage-with-cdate-as-string.js";

export type DealStagesResponseRetrieveADealStage = {
  dealStage?: DealStageWithCdateAsString;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesResponseRetrieveADealStageSchema: Schema<DealStagesResponseRetrieveADealStage> =
  s.object<DealStagesResponseRetrieveADealStage>(
    {
      dealStage: s.optional(s.lazy(() => dealStageWithCdateAsStringSchema)),
    },
    { additionalProperties: s.json() },
  );
