import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  updateStateMetadataInsightCardRequestSchema,
  type UpdateStateMetadataInsightCardRequest,
} from "./update-state-metadata-insight-card-request.js";

export type UpdateStateInsightCardRequest = {
  insight: string;
  metadata: UpdateStateMetadataInsightCardRequest;
};

export const updateStateInsightCardRequestSchema: Schema<UpdateStateInsightCardRequest> =
  s.object<UpdateStateInsightCardRequest>({
    insight: s.string(),
    metadata: updateStateMetadataInsightCardRequestSchema,
  });
