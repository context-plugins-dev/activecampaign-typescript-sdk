import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  childAccountsPaginationMetadataSchema,
  type ChildAccountsPaginationMetadata,
} from "./child-accounts-pagination-metadata.js";
import { hostedAccountsSchema, type HostedAccounts } from "./unions/hosted-accounts.js";

export type ChildAccountListResponse = {
  hostedAccounts: HostedAccounts;
  pagination: ChildAccountsPaginationMetadata;
};

export const childAccountListResponseSchema: Schema<ChildAccountListResponse> =
  s.object<ChildAccountListResponse>({
    hostedAccounts: hostedAccountsSchema,
    pagination: childAccountsPaginationMetadataSchema,
    _keysMap: {
      hostedAccounts: "hosted_accounts",
    },
  });
