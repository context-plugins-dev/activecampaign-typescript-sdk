import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type AccountForSnapshotResponse = {
  id: number;
  accountName: string;
  email: string;
};

const accountForSnapshotResponseProperties: s.Shape<AccountForSnapshotResponse> = {
  id: s.int(),
  accountName: s.string(),
  email: s.string(),
  _keysMap: {
    accountName: "account_name",
  },
};

export const accountForSnapshotResponseInternalSchema: Schema<AccountForSnapshotResponse> =
  s.object<AccountForSnapshotResponse>(accountForSnapshotResponseProperties);

export const accountForSnapshotResponseSchema: Schema<AccountForSnapshotResponse> = s.lazySchema(() =>
  s.object<AccountForSnapshotResponse>({
    ...accountForSnapshotResponseProperties,
    email: s.string().check(s.email()),
  }),
);
