import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { pipelinesSummarySchema, type PipelinesSummary } from "./pipelines-summary.js";
import { rangeInfoSchema, type RangeInfo } from "./range-info.js";

export type PipelinesSummaryResponse = {
  range: RangeInfo;
  currency: string;
  summary: PipelinesSummary;
};

export const pipelinesSummaryResponseSchema: Schema<PipelinesSummaryResponse> =
  s.object<PipelinesSummaryResponse>({
    range: rangeInfoSchema,
    currency: s.string(),
    summary: pipelinesSummarySchema,
  });
