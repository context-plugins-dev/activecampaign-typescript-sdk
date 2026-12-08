import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealStageDealStagesRequestSchema,
  type DealStageDealStagesRequest,
} from "./deal-stage-deal-stages-request.js";

export type DealStagesRequest = {
  dealStage?: DealStageDealStagesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealStagesRequestSchema: Schema<DealStagesRequest> = s.object<DealStagesRequest>(
  {
    dealStage: s.optional(s.lazy(() => dealStageDealStagesRequestSchema)),
  },
  { additionalProperties: s.json() },
);
