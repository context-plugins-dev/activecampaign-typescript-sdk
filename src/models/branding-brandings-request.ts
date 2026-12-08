import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrandingBrandingsRequest = {
  /** The group ID. This value will always be 3. @default 3 */
  groupid?: number;
  /** Title of software. Example: 'ActiveCampaign Email Marketing' */
  siteName?: string;
  siteLogo?: string;
  /** URL of small logo. Small logos appear in the header of the admin panel. */
  siteLogoSmall?: string;
  /** Content of non-removable header. Example: text header content */
  headerTextValue?: string;
  /** Content of non-removable header. Example: <p>header content here</p> */
  headerHtmlValue?: string;
  /** Content of non-removeable footer. Example: text footer content */
  footerTextValue?: string;
  /** Content of non-removeable footer. Example: <p>footer content here</p> */
  footerHtmlValue?: string;
  /** unknown */
  copyright?: boolean;
  /** unknown */
  version?: boolean;
  /** unknown */
  license?: boolean;
  /**
   * External links. To enable (which is the default) exclude this parameter entirely. To disable
   * (remove our branding), just pass this parameter with any value.
   */
  links?: boolean;
  help?: string;
  /** The actual HTML template (ONLY AVAILABLE FOR CERTAIN PLANS) */
  adminTemplateHtm?: string;
  /** The actual CSS. Example: test color: green; (ONLY AVAILABLE FOR CERTAIN PLANS) */
  adminTemplateCss?: string;
  /** The actual HTML template (ONLY AVAILABLE FOR CERTAIN PLANS) */
  publicTemplateHtm?: string;
  /** The actual CSS. Example: test color: green; (ONLY AVAILABLE FOR CERTAIN PLANS) */
  publicTemplateCss?: string;
  /** URL of the favicon. */
  favicon?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandingBrandingsRequestSchema: Schema<BrandingBrandingsRequest> =
  s.object<BrandingBrandingsRequest>(
    {
      groupid: s.defaulted(s.int(), 3),
      siteName: s.optional(s.string()),
      siteLogo: s.optional(s.string()),
      siteLogoSmall: s.optional(s.string()),
      headerTextValue: s.optional(s.string()),
      headerHtmlValue: s.optional(s.string()),
      footerTextValue: s.optional(s.string()),
      footerHtmlValue: s.optional(s.string()),
      copyright: s.optional(s.boolean()),
      version: s.optional(s.boolean()),
      license: s.optional(s.boolean()),
      links: s.optional(s.boolean()),
      help: s.optional(s.string()),
      adminTemplateHtm: s.optional(s.string()),
      adminTemplateCss: s.optional(s.string()),
      publicTemplateHtm: s.optional(s.string()),
      publicTemplateCss: s.optional(s.string()),
      favicon: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
