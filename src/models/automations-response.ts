import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationSchema, type Automation } from "./automation.js";
import {
  metaActiveCampaignApiV3AutomationsApiSchema,
  type MetaActiveCampaignApiV3AutomationsApi,
} from "./meta-active-campaign-api-v3-automations-api.js";

export type AutomationsResponse = {
  automations?: Automation[];
  meta?: MetaActiveCampaignApiV3AutomationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationsResponseSchema: Schema<AutomationsResponse> = s.object<AutomationsResponse>(
  {
    automations: s.optional(s.array(s.lazy(() => automationSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AutomationsApiSchema)),
  },
  { additionalProperties: s.json() },
);
