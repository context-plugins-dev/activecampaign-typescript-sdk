import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { pipelineSummarySchema, type PipelineSummary } from "./pipeline-summary.js";
import { rangeInfoSchema, type RangeInfo } from "./range-info.js";

export type PipelinesListResponse = {
  range: RangeInfo;
  currency: string;
  pipelines: PipelineSummary[];
  pagination: Pagination;
};

export const pipelinesListResponseSchema: Schema<PipelinesListResponse> = s.object<PipelinesListResponse>({
  range: rangeInfoSchema,
  currency: s.string(),
  pipelines: s.array(s.lazy(() => pipelineSummarySchema)),
  pagination: paginationSchema,
});
