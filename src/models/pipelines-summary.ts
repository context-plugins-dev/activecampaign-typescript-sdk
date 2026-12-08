import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { dealsBucketSchema, type DealsBucket } from "./deals-bucket.js";

export type PipelinesSummary = {
  averageDealRevenueCents: number;
  dealsOpen: DealsBucket;
  dealsWon: DealsBucket;
  dealsLost: DealsBucket;
  conversionRatePercent: number;
};

export const pipelinesSummarySchema: Schema<PipelinesSummary> = s.object<PipelinesSummary>({
  averageDealRevenueCents: s.int(),
  dealsOpen: dealsBucketSchema,
  dealsWon: dealsBucketSchema,
  dealsLost: dealsBucketSchema,
  conversionRatePercent: s.float64(),
  _keysMap: {
    averageDealRevenueCents: "average_deal_revenue_cents",
    dealsOpen: "deals_open",
    dealsWon: "deals_won",
    dealsLost: "deals_lost",
    conversionRatePercent: "conversion_rate_percent",
  },
});
