import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { smsCreditsSchema, type SmsCredits } from "./sms-credits.js";

export type CreditsResponse = {
  smsCredits?: SmsCredits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditsResponseSchema: Schema<CreditsResponse> = s.object<CreditsResponse>(
  {
    smsCredits: s.optional(s.lazy(() => smsCreditsSchema)),
  },
  { additionalProperties: s.json() },
);
