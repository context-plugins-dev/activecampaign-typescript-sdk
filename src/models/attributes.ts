import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Attributes = {
  /** The domain name to add to the whitelist @default "example.com" */
  whitelistedDomain?: string;
  /**
   * The page to while list under the domain. `*` means all pages should be whitelisted. If only
   * example.com/website needs to whitelisted, then the value should be `website`.
   *
   * @default "*"
   */
  whitelistedPage?: string;
  /** Whether to enable conversations @default false */
  conversationsEnabled?: boolean;
  /** Whether to enable web personalization @default false */
  wpEnabled?: boolean;
  /** Whether to enable site tracking @default true */
  trackingEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesSchema: Schema<Attributes> = s.object<Attributes>(
  {
    whitelistedDomain: s.defaulted(s.string(), "example.com"),
    whitelistedPage: s.defaulted(s.string(), "*"),
    conversationsEnabled: s.defaulted(s.boolean(), false),
    wpEnabled: s.defaulted(s.boolean(), false),
    trackingEnabled: s.defaulted(s.boolean(), true),
    _keysMap: {
      whitelistedDomain: "whitelisted_domain",
      whitelistedPage: "whitelisted_page",
      conversationsEnabled: "conversations_enabled",
      wpEnabled: "wp_enabled",
      trackingEnabled: "tracking_enabled",
    },
  },
  { additionalProperties: s.json() },
);
