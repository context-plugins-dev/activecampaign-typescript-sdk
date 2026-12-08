import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsCredits = {
  period?: string;
  nextRefillDate?: string;
  includedThisPeriod?: number;
  usedThisPeriod?: number;
  extra?: number;
  available?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsCreditsSchema: Schema<SmsCredits> = s.object<SmsCredits>(
  {
    period: s.optional(s.string()),
    nextRefillDate: s.optional(s.string()),
    includedThisPeriod: s.optional(s.int()),
    usedThisPeriod: s.optional(s.int()),
    extra: s.optional(s.int()),
    available: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
