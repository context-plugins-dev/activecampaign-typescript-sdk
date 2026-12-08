import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { pipelineResponseSchema, type PipelineResponse } from "../pipeline-response.js";

export type Pipelines = PipelineResponse[] | Record<string, PipelineResponse>;

export const pipelinesSchema: Schema<Pipelines> = s.of<Pipelines>(
  s.union([
    s.array(s.lazy(() => pipelineResponseSchema)),
    s.record(
      s.string(),
      s.lazy(() => pipelineResponseSchema),
    ),
  ]),
);
