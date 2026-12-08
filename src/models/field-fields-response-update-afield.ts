import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  linksActiveCampaignApiV3FieldsApiSchema,
  type LinksActiveCampaignApiV3FieldsApi,
} from "./links-active-campaign-api-v3-fields-api.js";

export type FieldFieldsResponseUpdateAField = {
  title?: string;
  descript?: string;
  type?: string;
  /** @default 0 */
  isrequired?: number;
  perstag?: string;
  defval?: string;
  /** @default 0 */
  showInList?: number;
  /** @default 0 */
  rows?: number;
  /** @default 0 */
  cols?: number;
  /** @default 0 */
  visible?: number;
  service?: string;
  /** @default 0 */
  ordernum?: number;
  cdate?: string;
  udate?: string;
  links?: LinksActiveCampaignApiV3FieldsApi;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldFieldsResponseUpdateAFieldSchema: Schema<FieldFieldsResponseUpdateAField> =
  s.object<FieldFieldsResponseUpdateAField>(
    {
      title: s.optional(s.string()),
      descript: s.optional(s.string()),
      type: s.optional(s.string()),
      isrequired: s.defaulted(s.int(), 0),
      perstag: s.optional(s.string()),
      defval: s.optional(s.string()),
      showInList: s.defaulted(s.int(), 0),
      rows: s.defaulted(s.int(), 0),
      cols: s.defaulted(s.int(), 0),
      visible: s.defaulted(s.int(), 0),
      service: s.optional(s.string()),
      ordernum: s.defaulted(s.int(), 0),
      cdate: s.optional(s.string()),
      udate: s.optional(s.string()),
      links: s.optional(s.lazy(() => linksActiveCampaignApiV3FieldsApiSchema)),
      id: s.optional(s.string()),
      _keysMap: {
        showInList: "show_in_list",
      },
    },
    { additionalProperties: s.json() },
  );
