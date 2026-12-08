import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actiondataSchema, type Actiondata } from "./actiondata.js";
import { cfieldSchema, type Cfield } from "./cfield.js";
import {
  linksActiveCampaignApiV3FormsApiSchema,
  type LinksActiveCampaignApiV3FormsApi,
} from "./links-active-campaign-api-v3-forms-api.js";
import { optionsSchema, type Options } from "./options.js";
import { styleSchema, type Style } from "./style.js";
import { submitdataSchema, type Submitdata } from "./submitdata.js";

export type Form = {
  name?: string;
  action?: string;
  actiondata?: Actiondata;
  submit?: string;
  submitdata?: Submitdata;
  url?: string;
  layout?: string;
  title?: string;
  body?: string;
  button?: string;
  thanks?: string;
  style?: Style;
  options?: Options;
  cfields?: Cfield[];
  parentformid?: string;
  userid?: string;
  addressid?: string;
  cdate?: string;
  udate?: string;
  entries?: string;
  aid?: unknown;
  links?: LinksActiveCampaignApiV3FormsApi;
  id?: string;
  address?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formSchema: Schema<Form> = s.object<Form>(
  {
    name: s.optional(s.string()),
    action: s.optional(s.string()),
    actiondata: s.optional(s.lazy(() => actiondataSchema)),
    submit: s.optional(s.string()),
    submitdata: s.optional(s.lazy(() => submitdataSchema)),
    url: s.optional(s.string()),
    layout: s.optional(s.string()),
    title: s.optional(s.string()),
    body: s.optional(s.string()),
    button: s.optional(s.string()),
    thanks: s.optional(s.string()),
    style: s.optional(s.lazy(() => styleSchema)),
    options: s.optional(s.lazy(() => optionsSchema)),
    cfields: s.optional(s.array(s.lazy(() => cfieldSchema))),
    parentformid: s.optional(s.string()),
    userid: s.optional(s.string()),
    addressid: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    entries: s.optional(s.string()),
    aid: s.optional(s.unknown()),
    links: s.optional(s.lazy(() => linksActiveCampaignApiV3FormsApiSchema)),
    id: s.optional(s.string()),
    address: s.optional(s.unknown()),
  },
  { additionalProperties: s.json() },
);
