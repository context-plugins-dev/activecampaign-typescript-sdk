import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formFormsResponseSchema, type FormFormsResponse } from "./form-forms-response.js";
import {
  metaActiveCampaignApiV3AddressesApiSchema,
  type MetaActiveCampaignApiV3AddressesApi,
} from "./meta-active-campaign-api-v3-addresses-api.js";

export type FormsResponseForms1 = {
  forms?: FormFormsResponse[];
  meta?: MetaActiveCampaignApiV3AddressesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formsResponseForms1Schema: Schema<FormsResponseForms1> = s.object<FormsResponseForms1>(
  {
    forms: s.optional(s.array(s.lazy(() => formFormsResponseSchema))),
    meta: s.optional(s.lazy(() => metaActiveCampaignApiV3AddressesApiSchema)),
  },
  { additionalProperties: s.json() },
);
