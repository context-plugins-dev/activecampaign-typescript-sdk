import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksAccountCustomFieldDatumSchema,
  type LinksAccountCustomFieldDatum,
} from "./links-account-custom-field-datum.js";

export type AccountCustomFieldDatumWithId = {
  id?: string;
  /** @default 0 */
  accountId?: number;
  /** @default 0 */
  customFieldId?: number;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  fieldValue?: string;
  links?: LinksAccountCustomFieldDatum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldDatumWithIdSchema: Schema<AccountCustomFieldDatumWithId> =
  s.object<AccountCustomFieldDatumWithId>(
    {
      id: s.optional(s.string()),
      accountId: s.defaulted(s.int(), 0),
      customFieldId: s.defaulted(s.int(), 0),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      fieldValue: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountCustomFieldDatumSchema)),
    },
    { additionalProperties: s.json() },
  );
