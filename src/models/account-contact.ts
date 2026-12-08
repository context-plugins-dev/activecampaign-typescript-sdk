import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountContact = {
  /** Account ID */
  account: number;
  /** Contact ID */
  contact: number;
  /** Job Title of the contact at the account */
  jobTitle?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactSchema: Schema<AccountContact> = s.object<AccountContact>(
  {
    account: s.int(),
    contact: s.int(),
    jobTitle: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
