import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3AutomationsApiSchema,
  type LinksActiveCampaignApiV3AutomationsApi,
} from "./links-active-campaign-api-v3-automations-api.js";

export type Automation = {
  name?: string;
  cdate?: string;
  mdate?: string;
  userid?: string;
  status?: string;
  entered?: string;
  exited?: string;
  hidden?: string;
  defaultscreenshot?: string;
  screenshot?: string;
  links?: LinksActiveCampaignApiV3AutomationsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automationSchema: Schema<Automation> = s.object<Automation>(
  {
    name: s.optional(s.string()),
    cdate: s.optional(s.string()),
    mdate: s.optional(s.string()),
    userid: s.optional(s.string()),
    status: s.optional(s.string()),
    entered: s.optional(s.string()),
    exited: s.optional(s.string()),
    hidden: s.optional(s.string()),
    defaultscreenshot: s.optional(s.string()),
    screenshot: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3AutomationsApiSchema)),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
