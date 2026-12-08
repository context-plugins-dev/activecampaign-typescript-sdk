import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowExecutionContactListSimpleInternalSchema,
  flowExecutionContactListSimpleSchema,
  type FlowExecutionContactListSimple,
} from "./flow-execution-contact-list-simple.js";

export type PaginatedFlowExecutionContactListSimpleList = {
  count: number;
  next?: string | null;
  previous?: string | null;
  results: FlowExecutionContactListSimple[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const paginatedFlowExecutionContactListSimpleListProperties: s.Shape<PaginatedFlowExecutionContactListSimpleList> =
  {
    count: s.int(),
    next: s.optionalNullable(s.string()),
    previous: s.optionalNullable(s.string()),
    results: s.array(s.lazy(() => flowExecutionContactListSimpleInternalSchema)),
  };

export const paginatedFlowExecutionContactListSimpleListInternalSchema: Schema<PaginatedFlowExecutionContactListSimpleList> =
  s.object<PaginatedFlowExecutionContactListSimpleList>(
    paginatedFlowExecutionContactListSimpleListProperties,
    { additionalProperties: s.json() },
  );

export const paginatedFlowExecutionContactListSimpleListSchema: Schema<PaginatedFlowExecutionContactListSimpleList> =
  s.lazySchema(() =>
    s.object<PaginatedFlowExecutionContactListSimpleList>(
      {
        ...paginatedFlowExecutionContactListSimpleListProperties,
        next: s.optionalNullable(s.string().check(s.url())),
        previous: s.optionalNullable(s.string().check(s.url())),
        results: s.array(s.lazy(() => flowExecutionContactListSimpleSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
