import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PipelineListPagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export const pipelineListPaginationSchema: Schema<PipelineListPagination> = s.object<PipelineListPagination>({
  total: s.int(),
  page: s.int(),
  limit: s.int(),
  totalPages: s.int(),
  _keysMap: {
    totalPages: "total_pages",
  },
});
