import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sentimentTasktypeOutcomeRelsRequestSchema,
  type SentimentTasktypeOutcomeRelsRequest,
} from "./sentiment-tasktype-outcome-rels-request.js";

export type TasktypeOutcomeRelsRequest = {
  /** Title of the outcome */
  title: string;
  /** Sentiment of the outcome */
  sentiment: SentimentTasktypeOutcomeRelsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tasktypeOutcomeRelsRequestSchema: Schema<TasktypeOutcomeRelsRequest> =
  s.object<TasktypeOutcomeRelsRequest>(
    {
      title: s.string(),
      sentiment: sentimentTasktypeOutcomeRelsRequestSchema,
    },
    { additionalProperties: s.json() },
  );
