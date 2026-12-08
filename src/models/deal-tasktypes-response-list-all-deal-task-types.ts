import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dealTasktypeDealTasktypesResponseListAllDealTaskTypesSchema,
  type DealTasktypeDealTasktypesResponseListAllDealTaskTypes,
} from "./deal-tasktype-deal-tasktypes-response-list-all-deal-task-types.js";
import { metaWithoutCurrenciesSchema, type MetaWithoutCurrencies } from "./meta-without-currencies.js";

export type DealTasktypesResponseListAllDealTaskTypes = {
  dealTasktypes?: DealTasktypeDealTasktypesResponseListAllDealTaskTypes[];
  meta?: MetaWithoutCurrencies;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealTasktypesResponseListAllDealTaskTypesSchema: Schema<DealTasktypesResponseListAllDealTaskTypes> =
  s.object<DealTasktypesResponseListAllDealTaskTypes>(
    {
      dealTasktypes: s.optional(
        s.array(s.lazy(() => dealTasktypeDealTasktypesResponseListAllDealTaskTypesSchema)),
      ),
      meta: s.optional(s.lazy(() => metaWithoutCurrenciesSchema)),
    },
    { additionalProperties: s.json() },
  );
