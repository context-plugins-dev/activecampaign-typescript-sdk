import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  dataActiveCampaignApiV3AccountsApiSchema,
  type DataActiveCampaignApiV3AccountsApi,
} from "./unions/data-active-campaign-api-v3-accounts-api.js";

export type CustomInstructionListResponse = {
  data: DataActiveCampaignApiV3AccountsApi;
};

export const customInstructionListResponseSchema: Schema<CustomInstructionListResponse> =
  s.object<CustomInstructionListResponse>({
    data: dataActiveCampaignApiV3AccountsApiSchema,
  });
