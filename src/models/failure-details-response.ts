import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailSchema, type FailureDetail } from "./failure-detail.js";

export type FailureDetailsResponse = {
  failures?: FailureDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDetailsResponseSchema: Schema<FailureDetailsResponse> = s.object<FailureDetailsResponse>(
  {
    failures: s.optional(s.array(s.lazy(() => failureDetailSchema))),
  },
  { additionalProperties: s.json() },
);
