import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actiondataFormSchema, type ActiondataForm } from "./actiondata-form.js";
import { cfieldFormSchema, type CfieldForm } from "./cfield-form.js";
import {
  linksActiveCampaignApiV3FormsApiSchema,
  type LinksActiveCampaignApiV3FormsApi,
} from "./links-active-campaign-api-v3-forms-api.js";
import { optionsFormSchema, type OptionsForm } from "./options-form.js";
import { styleFormSchema, type StyleForm } from "./style-form.js";
import { submitdataSchema, type Submitdata } from "./submitdata.js";

export type FormFormsResponse = {
  name?: string;
  action?: string;
  actiondata?: ActiondataForm;
  submit?: string;
  submitdata?: Submitdata;
  url?: string;
  layout?: string;
  title?: string;
  body?: string;
  button?: string;
  thanks?: string;
  style?: StyleForm;
  options?: OptionsForm;
  cfields?: CfieldForm[];
  parentformid?: string;
  userid?: string;
  addressid?: string;
  cdate?: string;
  udate?: string;
  entries?: string;
  aid?: string;
  defaultscreenshot?: string;
  recent?: unknown[];
  /** @default 0 */
  contacts?: number;
  /** @default 0 */
  deals?: number;
  links?: LinksActiveCampaignApiV3FormsApi;
  id?: string;
  address?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formFormsResponseSchema: Schema<FormFormsResponse> = s.object<FormFormsResponse>(
  {
    name: s.optional(s.string()),
    action: s.optional(s.string()),
    actiondata: s.optional(s.lazy(() => actiondataFormSchema)),
    submit: s.optional(s.string()),
    submitdata: s.optional(s.lazy(() => submitdataSchema)),
    url: s.optional(s.string()),
    layout: s.optional(s.string()),
    title: s.optional(s.string()),
    body: s.optional(s.string()),
    button: s.optional(s.string()),
    thanks: s.optional(s.string()),
    style: s.optional(s.lazy(() => styleFormSchema)),
    options: s.optional(s.lazy(() => optionsFormSchema)),
    cfields: s.optional(s.array(s.lazy(() => cfieldFormSchema))),
    parentformid: s.optional(s.string()),
    userid: s.optional(s.string()),
    addressid: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    entries: s.optional(s.string()),
    aid: s.optional(s.string()),
    defaultscreenshot: s.optional(s.string()),
    recent: s.optional(s.array(s.unknown())),
    contacts: s.defaulted(s.int(), 0),
    deals: s.defaulted(s.int(), 0),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3FormsApiSchema)),
    id: s.optional(s.string()),
    address: s.optional(s.unknown()),
  },
  { additionalProperties: s.json() },
);
