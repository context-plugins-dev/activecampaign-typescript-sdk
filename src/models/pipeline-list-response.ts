import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { pipelineListPaginationSchema, type PipelineListPagination } from "./pipeline-list-pagination.js";
import { pipelinesSchema, type Pipelines } from "./unions/pipelines.js";

export type PipelineListResponse = {
  pipelines: Pipelines;
  pagination: PipelineListPagination;
};

export const pipelineListResponseSchema: Schema<PipelineListResponse> = s.object<PipelineListResponse>({
  pipelines: pipelinesSchema,
  pagination: pipelineListPaginationSchema,
});
