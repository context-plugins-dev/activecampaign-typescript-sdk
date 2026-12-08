import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksAccountCustomFieldMetumSchema,
  type LinksAccountCustomFieldMetum,
} from "./links-account-custom-field-metum.js";

export type AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta = {
  id?: string;
  fieldLabel?: string;
  fieldType?: string;
  fieldOptions?: unknown;
  /** @default 0 */
  fieldDefault?: number;
  fieldDefaultCurrency?: unknown;
  /** @default 0 */
  isFormVisible?: number;
  /** @default 0 */
  isRequired?: number;
  /** @default 0 */
  displayOrder?: number;
  personalization?: string;
  knownFieldId?: unknown;
  /** @default 0 */
  hideFieldFlag?: number;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksAccountCustomFieldMetum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMetaSchema: Schema<AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta> =
  s.object<AccountCustomFieldMetumAccountCustomFieldMetaResponseListAllCustomFieldsMeta>(
    {
      id: s.optional(s.string()),
      fieldLabel: s.optional(s.string()),
      fieldType: s.optional(s.string()),
      fieldOptions: s.optional(s.unknown()),
      fieldDefault: s.defaulted(s.int(), 0),
      fieldDefaultCurrency: s.optional(s.unknown()),
      isFormVisible: s.defaulted(s.int(), 0),
      isRequired: s.defaulted(s.int(), 0),
      displayOrder: s.defaulted(s.int(), 0),
      personalization: s.optional(s.string()),
      knownFieldId: s.optional(s.unknown()),
      hideFieldFlag: s.defaulted(s.int(), 0),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountCustomFieldMetumSchema)),
    },
    { additionalProperties: s.json() },
  );
