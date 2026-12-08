import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionListInternalSchema,
  flowExecutionListSchema,
  type FlowExecutionList,
} from "./flow-execution-list.js";

export type PaginatedFlowExecutionListList = {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: FlowExecutionList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedFlowExecutionListListProperties: s.Shape<PaginatedFlowExecutionListList> = {
  count: s.int(),
  next: s.optionalNullable(s.string()),
  previous: s.optionalNullable(s.string()),
  results: s.array(s.lazy(() => flowExecutionListInternalSchema)),
};

export const paginatedFlowExecutionListListInternalSchema: Schema<PaginatedFlowExecutionListList> =
  s.object<PaginatedFlowExecutionListList>(paginatedFlowExecutionListListProperties, {
    additionalProperties: s.json(),
  });

export const paginatedFlowExecutionListListSchema: Schema<PaginatedFlowExecutionListList> = s.lazySchema(() =>
  s.object<PaginatedFlowExecutionListList>(
    {
      ...paginatedFlowExecutionListListProperties,
      next: s.optionalNullable(s.string().check(s.url())),
      previous: s.optionalNullable(s.string().check(s.url())),
      results: s.array(s.lazy(() => flowExecutionListSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
