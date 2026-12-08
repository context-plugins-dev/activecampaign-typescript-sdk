import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Am2CreateSnapshotRequest = {
  accountId: number;
  name: string;
};

export const am2CreateSnapshotRequestSchema: Schema<Am2CreateSnapshotRequest> =
  s.object<Am2CreateSnapshotRequest>({
    accountId: s.int(),
    name: s.string(),
    _keysMap: {
      accountId: "account_id",
    },
  });
