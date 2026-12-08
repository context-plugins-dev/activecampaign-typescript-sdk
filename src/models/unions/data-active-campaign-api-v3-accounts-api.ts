import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  customInstructionResponseSchema,
  type CustomInstructionResponse,
} from "../custom-instruction-response.js";

export type DataActiveCampaignApiV3AccountsApi =
  | CustomInstructionResponse[]
  | Record<string, CustomInstructionResponse>;

export const dataActiveCampaignApiV3AccountsApiSchema: Schema<DataActiveCampaignApiV3AccountsApi> =
  s.of<DataActiveCampaignApiV3AccountsApi>(
    s.union([
      s.array(s.lazy(() => customInstructionResponseSchema)),
      s.record(
        s.string(),
        s.lazy(() => customInstructionResponseSchema),
      ),
    ]),
  );
