import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { disabledSchema, type Disabled } from "./disabled.js";
import { sentimentSchema, type Sentiment } from "./sentiment.js";

export type TaskOutccomesRequest = {
  /** Task outcome's title. The title should be unique among task outcomes. */
  title: string;
  /** Sentiment of the outcome. Only three values are currently allowed. */
  sentiment: Sentiment;
  /** 1 is for disabled and 0 is for active outcome. */
  disabled?: Disabled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskOutccomesRequestSchema: Schema<TaskOutccomesRequest> = s.object<TaskOutccomesRequest>(
  {
    title: s.string(),
    sentiment: sentimentSchema,
    disabled: s.optional(s.lazy(() => disabledSchema)),
  },
  { additionalProperties: s.json() },
);
