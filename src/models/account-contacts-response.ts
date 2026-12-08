import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountContactAccountContactsResponseSchema,
  type AccountContactAccountContactsResponse,
} from "./account-contact-account-contacts-response.js";

export type AccountContactsResponse = {
  accountContact?: AccountContactAccountContactsResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountContactsResponseSchema: Schema<AccountContactsResponse> =
  s.object<AccountContactsResponse>(
    {
      accountContact: s.optional(s.lazy(() => accountContactAccountContactsResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
