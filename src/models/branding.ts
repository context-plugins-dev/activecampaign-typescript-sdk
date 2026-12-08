import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Branding = {
  groupid?: string;
  siteName?: string;
  siteLogo?: string;
  siteLogoSmall?: string;
  headerTextValue?: string;
  headerHtmlValue?: string;
  footerTextValue?: string;
  footerHtmlValue?: string;
  copyright?: string;
  version?: string;
  license?: string;
  links?: string;
  help?: string;
  adminTemplateHtm?: string;
  adminTemplateCss?: string;
  publicTemplateHtm?: string;
  publicTemplateCss?: string;
  favicon?: unknown;
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingSchema: Schema<Branding> = s.object<Branding>(
  {
    groupid: s.optional(s.string()),
    siteName: s.optional(s.string()),
    siteLogo: s.optional(s.string()),
    siteLogoSmall: s.optional(s.string()),
    headerTextValue: s.optional(s.string()),
    headerHtmlValue: s.optional(s.string()),
    footerTextValue: s.optional(s.string()),
    footerHtmlValue: s.optional(s.string()),
    copyright: s.optional(s.string()),
    version: s.optional(s.string()),
    license: s.optional(s.string()),
    links: s.optional(s.string()),
    help: s.optional(s.string()),
    adminTemplateHtm: s.optional(s.string()),
    adminTemplateCss: s.optional(s.string()),
    publicTemplateHtm: s.optional(s.string()),
    publicTemplateCss: s.optional(s.string()),
    favicon: s.optional(s.unknown()),
    id: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
