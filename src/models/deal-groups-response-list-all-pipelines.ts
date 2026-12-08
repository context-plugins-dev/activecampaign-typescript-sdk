import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dealGroupWithCdateSchema, type DealGroupWithCdate } from "./deal-group-with-cdate.js";
import {
  dealStageWithCdateAsStringSchema,
  type DealStageWithCdateAsString,
} from "./deal-stage-with-cdate-as-string.js";
import { metaWithoutCurrenciesSchema, type MetaWithoutCurrencies } from "./meta-without-currencies.js";

export type DealGroupsResponseListAllPipelines = {
  dealGroups?: DealGroupWithCdate[];
  dealStages?: DealStageWithCdateAsString[];
  meta?: MetaWithoutCurrencies;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealGroupsResponseListAllPipelinesSchema: Schema<DealGroupsResponseListAllPipelines> =
  s.object<DealGroupsResponseListAllPipelines>(
    {
      dealGroups: s.optional(s.array(s.lazy(() => dealGroupWithCdateSchema))),
      dealStages: s.optional(s.array(s.lazy(() => dealStageWithCdateAsStringSchema))),
      meta: s.optional(s.lazy(() => metaWithoutCurrenciesSchema)),
    },
    { additionalProperties: s.json() },
  );
