import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type ErrorDealStagesDeals422Error = {
  detail?: string;
  source?: Source;
  /** @default 0 */
  status?: number;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDealStagesDeals422ErrorSchema: Schema<ErrorDealStagesDeals422Error> =
  s.object<ErrorDealStagesDeals422Error>(
    {
      detail: s.optional(s.string()),
      source: s.optional(s.lazy(() => sourceSchema)),
      status: s.defaulted(s.int(), 0),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
