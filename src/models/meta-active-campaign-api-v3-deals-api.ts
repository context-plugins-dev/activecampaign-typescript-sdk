import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currenciesSchema, type Currencies } from "./currencies.js";

export type MetaActiveCampaignApiV3DealsApi = {
  currencies?: Currencies;
  /** @default 0 */
  total?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignApiV3DealsApiSchema: Schema<MetaActiveCampaignApiV3DealsApi> =
  s.object<MetaActiveCampaignApiV3DealsApi>(
    {
      currencies: s.optional(s.lazy(() => currenciesSchema)),
      total: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
