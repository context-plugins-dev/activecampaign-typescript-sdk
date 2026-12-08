import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";

export type DealActiveCampaignApiV3DealsApi = {
  /** Deal's title. */
  title: string;
  /** Deal's description */
  description?: string;
  /** Deal’s account id. Required if `deal.contact` is not provided. */
  account: string;
  /** Deal's primary contact's id. Required if `deal.account` is not provided. */
  contact: string;
  /** Deal's value in cents. (i.e. $456.78 => 45678). Must be greater than or equal to zero. */
  value: number;
  /** Deal's currency in 3-digit ISO format, lowercased. */
  currency: string;
  /**
   * Deal's pipeline id. Required if `deal.stage` is not provided. If `deal.group` is not provided,
   * the stage's pipeline will be assigned to the deal automatically.
   */
  group: string;
  /**
   * Deal's stage id. Required if `deal.group` is not provided. If `deal.stage` is not provided, the
   * deal will be assigned with the first stage in the pipeline provided in `deal.group`.
   */
  stage: string;
  /** Deal's owner id. Required if pipeline's auto-assign option is disabled. */
  owner: string;
  /** Deal's percentage. */
  percent?: number;
  /** Deal's status. See [available values](ref:deal). @default 0 */
  status?: number;
  /**
   * Deal's custom field values `{customFieldId: string, fieldValue: string,
   * fieldCurrency?:string}[]`
   */
  fields?: Field[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dealActiveCampaignApiV3DealsApiSchema: Schema<DealActiveCampaignApiV3DealsApi> =
  s.object<DealActiveCampaignApiV3DealsApi>(
    {
      title: s.string(),
      description: s.optional(s.string()),
      account: s.string(),
      contact: s.string(),
      value: s.int(),
      currency: s.string(),
      group: s.string(),
      stage: s.string(),
      owner: s.string(),
      percent: s.optional(s.int()),
      status: s.defaulted(s.int(), 0),
      fields: s.optional(s.array(s.lazy(() => fieldSchema))),
    },
    { additionalProperties: s.json() },
  );
