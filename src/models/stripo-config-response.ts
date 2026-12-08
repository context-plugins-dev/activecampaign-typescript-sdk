import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { allMessagesArrSchema, type AllMessagesArr } from "./all-messages-arr.js";
import { colorPickerBrandKitSchema, type ColorPickerBrandKit } from "./color-picker-brand-kit.js";

export type StripoConfigResponse = {
  stripoScriptSrc?: string;
  stripoApiBaseUrl?: string;
  localeCode?: string;
  allowedScriptSourceDomains?: string[];
  contentApiUrl?: string;
  hostedMounterJsUrl?: string;
  colorPickerBrandKits?: ColorPickerBrandKit[];
  brandingFooterHtmlContent?: string;
  allMessagesArr?: AllMessagesArr[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripoConfigResponseSchema: Schema<StripoConfigResponse> = s.object<StripoConfigResponse>(
  {
    stripoScriptSrc: s.optional(s.string()),
    stripoApiBaseUrl: s.optional(s.string()),
    localeCode: s.optional(s.string()),
    allowedScriptSourceDomains: s.optional(s.array(s.string())),
    contentApiUrl: s.optional(s.string()),
    hostedMounterJsUrl: s.optional(s.string()),
    colorPickerBrandKits: s.optional(s.array(s.lazy(() => colorPickerBrandKitSchema))),
    brandingFooterHtmlContent: s.optional(s.string()),
    allMessagesArr: s.optional(s.array(s.lazy(() => allMessagesArrSchema))),
  },
  { additionalProperties: s.json() },
);
