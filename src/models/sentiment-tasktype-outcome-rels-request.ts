import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sentiment of the outcome */
export const SentimentTasktypeOutcomeRelsRequest = {
  Positive: "Positive",
  Neutral: "Neutral",
  Negative: "Negative",
} as const;
export type SentimentTasktypeOutcomeRelsRequest =
  | (typeof SentimentTasktypeOutcomeRelsRequest)[keyof typeof SentimentTasktypeOutcomeRelsRequest]
  | (string & {});

export const sentimentTasktypeOutcomeRelsRequestSchema: EnumSchema<SentimentTasktypeOutcomeRelsRequest> =
  s.enumOf<SentimentTasktypeOutcomeRelsRequest>(SentimentTasktypeOutcomeRelsRequest);
