import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accountCloningStatusListPaginationSchema,
  type AccountCloningStatusListPagination,
} from "./account-cloning-status-list-pagination.js";
import {
  accountCloningStatusResponseSchema,
  type AccountCloningStatusResponse,
} from "./account-cloning-status-response.js";

export type AccountCloningStatusListResponse = {
  items: AccountCloningStatusResponse[];
  pagination: AccountCloningStatusListPagination;
};

export const accountCloningStatusListResponseSchema: Schema<AccountCloningStatusListResponse> =
  s.object<AccountCloningStatusListResponse>({
    items: s.array(s.lazy(() => accountCloningStatusResponseSchema)),
    pagination: accountCloningStatusListPaginationSchema,
  });
