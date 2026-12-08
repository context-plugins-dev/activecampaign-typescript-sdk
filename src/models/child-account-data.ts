import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type ChildAccountData = {
  id: number;
  resellerId?: number | null;
  accountName?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export const childAccountDataSchema: Schema<ChildAccountData> = s.object<ChildAccountData>({
  id: s.int(),
  resellerId: s.optionalNullable(s.int()),
  accountName: s.optionalNullable(s.string()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    resellerId: "reseller_id",
    accountName: "account_name",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
});
