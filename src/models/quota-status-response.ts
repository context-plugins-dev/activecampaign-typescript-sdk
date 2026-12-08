import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type QuotaStatusResponse = {
  quotaLimitBytes: number;
  currentUsageBytes: number;
  availableBytes: number;
};

export const quotaStatusResponseSchema: Schema<QuotaStatusResponse> = s.object<QuotaStatusResponse>({
  quotaLimitBytes: s.int(),
  currentUsageBytes: s.int(),
  availableBytes: s.int(),
  _keysMap: {
    quotaLimitBytes: "quota_limit_bytes",
    currentUsageBytes: "current_usage_bytes",
    availableBytes: "available_bytes",
  },
});
