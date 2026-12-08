import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typePartnersCrmSyncApiSchema, type TypePartnersCrmSyncApi } from "./type-partners-crm-sync-api.js";

export type UpsertPipelineSyncTargetRequest = {
  type?: TypePartnersCrmSyncApi | null;
  accountIds?: number[] | null;
  labelIds?: number[] | null;
};

export const upsertPipelineSyncTargetRequestSchema: Schema<UpsertPipelineSyncTargetRequest> =
  s.object<UpsertPipelineSyncTargetRequest>({
    type: s.optionalNullable(s.lazy(() => typePartnersCrmSyncApiSchema)),
    accountIds: s.optionalNullable(s.array(s.int())),
    labelIds: s.optionalNullable(s.array(s.int())),
    _keysMap: {
      accountIds: "account_ids",
      labelIds: "label_ids",
    },
  });
