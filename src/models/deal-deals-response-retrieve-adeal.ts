import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DealDealsResponseRetrieveADeal = {
  id?: string;
  /** @default true */
  isDisabled?: boolean;
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealDealsResponseRetrieveADealSchema: Schema<DealDealsResponseRetrieveADeal> =
  s.object<DealDealsResponseRetrieveADeal>(
    {
      id: s.optional(s.string()),
      isDisabled: s.defaulted(s.boolean(), true),
      title: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
