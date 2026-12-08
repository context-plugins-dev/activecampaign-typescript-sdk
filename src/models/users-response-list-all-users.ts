import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";
import { userWithPhoneSchema, type UserWithPhone } from "./user-with-phone.js";

export type UsersResponseListAllUsers = {
  users?: UserWithPhone[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersResponseListAllUsersSchema: Schema<UsersResponseListAllUsers> =
  s.object<UsersResponseListAllUsers>(
    {
      users: s.optional(s.array(s.lazy(() => userWithPhoneSchema))),
      meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
