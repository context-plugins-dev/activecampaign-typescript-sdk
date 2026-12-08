import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type AccountAccountsRequest = {
  /** Account's name */
  name?: string;
  /** Account's website */
  accountUrl?: string;
  /**
   * Account's custom field values `{customFieldId: int, fieldValue: string,
   * fieldCurrency?:string}[]`
   */
  fields?: Field[];
  /** The userId of the Account owner. @default 1 */
  owner?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAccountsRequestSchema: Schema<AccountAccountsRequest> = s.object<AccountAccountsRequest>(
  {
    name: s.optional(s.string()),
    accountUrl: s.optional(s.string()),
    fields: s.optional(s.array(s.lazy(() => fieldSchema))),
    owner: s.defaulted(s.int(), 1),
  },
  { additionalProperties: s.json() },
);
