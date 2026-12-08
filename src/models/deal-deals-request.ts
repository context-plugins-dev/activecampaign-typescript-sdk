import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type DealDealsRequest = {
  /** Deal's title. */
  title?: string;
  /** Deal's description */
  description?: string;
  /** Deal's account id */
  account?: string;
  /** Deal's primary contact id. */
  contact?: string;
  /** Deal's value in cents. (i.e. $456.78 => 45678). Must be greater than or equal to zero. */
  value?: number;
  /** Deal's currency in 3-digit ISO format, lowercased. */
  currency?: string;
  /** Deal's pipeline id. Deal's stage or `deal.stage` should belong to `deal.group`. */
  group?: string;
  /**
   * Deal's stage id. `deal.stage` should belong to Deal's pipeline or `deal.group`.
   *
   * @default "0"
   */
  stage?: string;
  /** Deal's owner id. */
  owner?: string;
  /** Deal's percentage. */
  percent?: number;
  /** Deal's status (0="open", 1="won", or 2="lost") @default 0 */
  status?: number;
  /**
   * Deal's custom field values `{customFieldId: string, fieldValue: string,
   * fieldCurrency?:string}[]`
   */
  fields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealDealsRequestSchema: Schema<DealDealsRequest> = s.object<DealDealsRequest>(
  {
    title: s.optional(s.string()),
    description: s.optional(s.string()),
    account: s.optional(s.string()),
    contact: s.optional(s.string()),
    value: s.optional(s.int()),
    currency: s.optional(s.string()),
    group: s.optional(s.string()),
    stage: s.defaulted(s.string(), "0"),
    owner: s.optional(s.string()),
    percent: s.optional(s.int()),
    status: s.defaulted(s.int(), 0),
    fields: s.optional(s.array(s.lazy(() => fieldSchema))),
  },
  { additionalProperties: s.json() },
);
