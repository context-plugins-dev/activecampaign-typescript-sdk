import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AccountCloningStatusListPagination = {
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
};

export const accountCloningStatusListPaginationSchema: Schema<AccountCloningStatusListPagination> =
  s.object<AccountCloningStatusListPagination>({
    total: s.int(),
    page: s.int(),
    perPage: s.int(),
    totalPages: s.int(),
    _keysMap: {
      perPage: "per_page",
      totalPages: "total_pages",
    },
  });
