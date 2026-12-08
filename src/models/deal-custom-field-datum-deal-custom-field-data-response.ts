import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksDealCustomFieldDatumSchema,
  type LinksDealCustomFieldDatum,
} from "./links-deal-custom-field-datum.js";

export type DealCustomFieldDatumDealCustomFieldDataResponse = {
  id?: string;
  /** @default 0 */
  dealCustomFieldMetumId?: number;
  /** @default 0 */
  dealId?: number;
  /** @default 0 */
  customFieldId?: number;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  fieldValue?: string;
  links?: LinksDealCustomFieldDatum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealCustomFieldDatumDealCustomFieldDataResponseSchema: Schema<DealCustomFieldDatumDealCustomFieldDataResponse> =
  s.object<DealCustomFieldDatumDealCustomFieldDataResponse>(
    {
      id: s.optional(s.string()),
      dealCustomFieldMetumId: s.defaulted(s.int(), 0),
      dealId: s.defaulted(s.int(), 0),
      customFieldId: s.defaulted(s.int(), 0),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      fieldValue: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksDealCustomFieldDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
