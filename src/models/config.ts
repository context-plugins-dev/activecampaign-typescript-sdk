import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksConfigSchema, type LinksConfig } from "./links-config.js";

export type Config = {
  keyname?: string;
  section?: string;
  item?: string;
  userid?: string;
  val?: string;
  cdate?: string;
  udate?: string;
  links?: LinksConfig;
  id?: string;
  owner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const configSchema: Schema<Config> = s.object<Config>(
  {
    keyname: s.optional(s.string()),
    section: s.optional(s.string()),
    item: s.optional(s.string()),
    userid: s.optional(s.string()),
    val: s.optional(s.string()),
    cdate: s.optional(s.string()),
    udate: s.optional(s.string()),
    links: s.optional(s.lazy(() => linksConfigSchema)),
    id: s.optional(s.string()),
    owner: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
