import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typePartnersCrmSyncApiSchema, type TypePartnersCrmSyncApi } from "./type-partners-crm-sync-api.js";

export type PipelineSyncTargetResponse = {
  type?: TypePartnersCrmSyncApi | null;
  accountIds: number[];
  labelIds: number[];
};

export const pipelineSyncTargetResponseSchema: Schema<PipelineSyncTargetResponse> =
  s.object<PipelineSyncTargetResponse>({
    type: s.optionalNullable(s.lazy(() => typePartnersCrmSyncApiSchema)),
    accountIds: s.array(s.int()),
    labelIds: s.array(s.int()),
    _keysMap: {
      accountIds: "account_ids",
      labelIds: "label_ids",
    },
  });
