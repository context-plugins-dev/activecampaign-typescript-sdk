import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3FieldsApiSchema,
  type LinksActiveCampaignApiV3FieldsApi,
} from "./links-active-campaign-api-v3-fields-api.js";

export type FieldFieldsResponseRetrieveACustomFieldContact = {
  title?: string;
  descript?: string;
  type?: string;
  isrequired?: string;
  perstag?: string;
  defval?: string;
  showInList?: string;
  rows?: string;
  cols?: string;
  visible?: string;
  service?: string;
  ordernum?: string;
  cdate?: string;
  udate?: string;
  options?: unknown[];
  relations?: string[];
  links?: LinksActiveCampaignApiV3FieldsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldFieldsResponseRetrieveACustomFieldContactSchema: Schema<FieldFieldsResponseRetrieveACustomFieldContact> =
  s.object<FieldFieldsResponseRetrieveACustomFieldContact>(
    {
      title: s.optional(s.string()),
      descript: s.optional(s.string()),
      type: s.optional(s.string()),
      isrequired: s.optional(s.string()),
      perstag: s.optional(s.string()),
      defval: s.optional(s.string()),
      showInList: s.optional(s.string()),
      rows: s.optional(s.string()),
      cols: s.optional(s.string()),
      visible: s.optional(s.string()),
      service: s.optional(s.string()),
      ordernum: s.optional(s.string()),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      options: s.optional(s.array(s.unknown())),
      relations: s.optional(s.array(s.string())),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3FieldsApiSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        showInList: "show_in_list",
      },
    },
    { additionalProperties: s.json() },
  );
