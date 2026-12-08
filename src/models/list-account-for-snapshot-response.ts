import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  accountForSnapshotResponseInternalSchema,
  accountForSnapshotResponseSchema,
  type AccountForSnapshotResponse,
} from "./account-for-snapshot-response.js";

export type ListAccountForSnapshotResponse = {
  /** List of accounts available for snapshots. */
  accounts: AccountForSnapshotResponse[];
};

const listAccountForSnapshotResponseProperties: s.Shape<ListAccountForSnapshotResponse> = {
  accounts: s.array(s.lazy(() => accountForSnapshotResponseInternalSchema)),
};

export const listAccountForSnapshotResponseInternalSchema: Schema<ListAccountForSnapshotResponse> =
  s.object<ListAccountForSnapshotResponse>(listAccountForSnapshotResponseProperties);

export const listAccountForSnapshotResponseSchema: Schema<ListAccountForSnapshotResponse> = s.lazySchema(() =>
  s.object<ListAccountForSnapshotResponse>({
    ...listAccountForSnapshotResponseProperties,
    accounts: s.array(s.lazy(() => accountForSnapshotResponseSchema)),
  }),
);
