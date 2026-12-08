import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type Account = {
  /** Account's name */
  name: string;
  /** Account's website */
  accountUrl?: string;
  /** The userId of the account owner. @default 1 */
  owner?: number;
  /**
   * Account's custom field values `{customFieldId: int, fieldValue: string,
   * fieldCurrency?:string}[]`
   */
  fields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    name: s.string(),
    accountUrl: s.optional(s.string()),
    owner: s.defaulted(s.int(), 1),
    fields: s.optional(s.array(s.lazy(() => fieldSchema))),
  },
  { additionalProperties: s.json() },
);
