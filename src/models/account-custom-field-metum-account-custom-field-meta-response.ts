import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksAccountCustomFieldMetumSchema,
  type LinksAccountCustomFieldMetum,
} from "./links-account-custom-field-metum.js";

export type AccountCustomFieldMetumAccountCustomFieldMetaResponse = {
  id?: string;
  fieldLabel?: string;
  fieldType?: string;
  fieldOptions?: unknown;
  fieldDefault?: string;
  /** @default 0 */
  isFormVisible?: number;
  /** @default 0 */
  isRequired?: number;
  /** @default 0 */
  displayOrder?: number;
  createdTimestamp?: string;
  updatedTimestamp?: string;
  links?: LinksAccountCustomFieldMetum;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountCustomFieldMetumAccountCustomFieldMetaResponseSchema: Schema<AccountCustomFieldMetumAccountCustomFieldMetaResponse> =
  s.object<AccountCustomFieldMetumAccountCustomFieldMetaResponse>(
    {
      id: s.optional(s.string()),
      fieldLabel: s.optional(s.string()),
      fieldType: s.optional(s.string()),
      fieldOptions: s.optional(s.unknown()),
      fieldDefault: s.optional(s.string()),
      isFormVisible: s.defaulted(s.int(), 0),
      isRequired: s.defaulted(s.int(), 0),
      displayOrder: s.defaulted(s.int(), 0),
      createdTimestamp: s.optional(s.string()),
      updatedTimestamp: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksAccountCustomFieldMetumSchema)),
    },
    { additionalProperties: s.json() },
  );
