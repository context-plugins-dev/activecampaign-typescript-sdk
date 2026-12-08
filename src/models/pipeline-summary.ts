import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { topAccountSchema, type TopAccount } from "./top-account.js";

export type PipelineSummary = {
  id: number;
  name: string;
  dealsOpen: number;
  dealsWon: number;
  dealsLost: number;
  conversionRatePercent: number;
  totalRevenueCents: number;
  topAccount?: TopAccount | null;
};

export const pipelineSummarySchema: Schema<PipelineSummary> = s.object<PipelineSummary>({
  id: s.int(),
  name: s.string(),
  dealsOpen: s.int(),
  dealsWon: s.int(),
  dealsLost: s.int(),
  conversionRatePercent: s.float64(),
  totalRevenueCents: s.int(),
  topAccount: s.optionalNullable(s.lazy(() => topAccountSchema)),
  _keysMap: {
    dealsOpen: "deals_open",
    dealsWon: "deals_won",
    dealsLost: "deals_lost",
    conversionRatePercent: "conversion_rate_percent",
    totalRevenueCents: "total_revenue_cents",
    topAccount: "top_account",
  },
});
